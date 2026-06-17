const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// CREATE ROLE
router.post('/', async (req, res) => {
    try {
        const {
            RoleName,
            RoleDescription
        } = req.body;

        const [result] = await pool.execute(`
            INSERT INTO dbo_tblroles (
                RoleName,
                RoleDescription
            )
            VALUES (?, ?)
        `, [
            RoleName,
            RoleDescription
        ]);

        res.status(201).json({
            success: true,
            roleId: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET ALL ROLES
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT *
            FROM dbo_tblroles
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

// GET ROLE BY ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT *
            FROM dbo_tblroles
            WHERE RoleId = ?
        `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Role not found'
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

// UPDATE ROLE
router.put('/:id', async (req, res) => {
    try {
        const {
            RoleName,
            RoleDescription
        } = req.body;

        await pool.execute(`
            UPDATE dbo_tblroles
            SET
                RoleName = ?,
                RoleDescription = ?
            WHERE RoleId = ?
        `, [
            RoleName,
            RoleDescription,
            req.params.id
        ]);

        res.json({
            success: true,
            message: 'Role updated successfully'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// DELETE ROLE
router.delete('/:id', async (req, res) => {
    try {
        await pool.execute(`
            DELETE FROM dbo_tblroles
            WHERE RoleId = ?
        `, [req.params.id]);

        res.json({
            success: true,
            message: 'Role deleted successfully'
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