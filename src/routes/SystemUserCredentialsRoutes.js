const express = require('express');
const router = express.Router();

const bcrypt = require('bcrypt');

const pool = require('../config/db');

const {
encrypt,
decrypt
} = require('../utility/encryption');

router.post('/', async (req, res) => {

try {

    const {
        SystemUserId,
        Username,
        Password,
        IsSecured
    } = req.body;

    const hashedPassword =
        await bcrypt.hash(
            Password,
            10
        );

    const [result] =
        await pool.execute(
            `
            INSERT INTO dbo_tblsystemusercredentials (
                SystemUserId,
                SystemUserUsername,
                SystemUserPassword,
                SystemUserCredentialIsSecured,
                SystemUserCredentialCreatedAt,
                SystemUserCredentialLastUpdatedAt
            )
            VALUES (?, ?, ?, ?, NOW(6), NOW(6))
            `,
            [
                SystemUserId,
                encrypt(Username),
                hashedPassword,
                IsSecured ?? true
            ]
        );

    res.status(201).json({
        success: true,
        credentialId: result.insertId
    });

} catch (error) {

    console.error(error);

    res.status(500).json({
        success: false,
        message: error.message
    });
}


});

router.get('/:userId', async (req, res) => {


try {

    const [rows] =
        await pool.execute(
            `
            SELECT *
            FROM dbo_tblsystemusercredentials
            WHERE SystemUserId = ?
            `,
            [req.params.userId]
        );

    const result =
        rows.map(row => ({

            SystemUserCredentialId:
                row.SystemUserCredentialId,

            SystemUserId:
                row.SystemUserId,

            Username:
                decrypt(
                    row.SystemUserUsername
                ),

            Password:
                '[HASHED PASSWORD]',

            IsSecured:
                row.SystemUserCredentialIsSecured
        }));

    res.json(result);

} catch (error) {

    console.error(error);

    res.status(500).json({
        success: false,
        message: error.message
    });
}


});

module.exports = router;
