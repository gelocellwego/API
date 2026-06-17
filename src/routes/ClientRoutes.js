const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// CREATE CLIENT
router.post('/', async (req, res) => {
    try {
        const {
            ClientName,
            ClientAddress,
            ClientCeoName,
            ClientContactNumber,
            ClientEmailAddress
        } = req.body;

        const [result] = await pool.execute(`
            INSERT INTO dbo_tblclients (
                ClientName,
                ClientAddress,
                ClientCeoName,
                ClientContactNumber,
                ClientEmailAddress,
                ClientIsActive,
                ClientIsDeleted,
                ClientCreatedAt
            )
            VALUES (?, ?, ?, ?, ?, 1, 0, NOW(6))
        `, [
            ClientName,
            ClientAddress,
            ClientCeoName,
            ClientContactNumber,
            ClientEmailAddress
        ]);

        res.status(201).json({
            success: true,
            clientId: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET ALL CLIENTS
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT *
            FROM dbo_tblclients
            WHERE ClientIsDeleted = 0
        `);

        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET CLIENT BY ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT *
            FROM dbo_tblclients
            WHERE ClientId = ?
            AND ClientIsDeleted = 0
        `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Client not found'
            });
        }

        res.json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// UPDATE CLIENT
router.put('/:id', async (req, res) => {
    try {
        const {
            ClientName,
            ClientAddress,
            ClientCeoName,
            ClientContactNumber,
            ClientEmailAddress,
            ClientIsActive
        } = req.body;

        await pool.execute(`
            UPDATE dbo_tblclients
            SET
                ClientName = ?,
                ClientAddress = ?,
                ClientCeoName = ?,
                ClientContactNumber = ?,
                ClientEmailAddress = ?,
                ClientIsActive = ?
            WHERE ClientId = ?
        `, [
            ClientName,
            ClientAddress,
            ClientCeoName,
            ClientContactNumber,
            ClientEmailAddress,
            ClientIsActive,
            req.params.id
        ]);

        res.json({
            success: true,
            message: 'Client updated successfully'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// SOFT DELETE CLIENT
router.delete('/:id', async (req, res) => {
    try {
        await pool.execute(`
            UPDATE dbo_tblclients
            SET
                ClientIsDeleted = 1,
                ClientDeletedAt = NOW(6)
            WHERE ClientId = ?
        `, [req.params.id]);

        res.json({
            success: true,
            message: 'Client deleted successfully'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;