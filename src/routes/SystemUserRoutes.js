const express = require('express');
const router = express.Router();
const pool = require('../config/db');

const {
encrypt,
decrypt
} = require('../utility/encryption');

// CREATE USER
router.post('/', async (req, res) => {
try {
const {
SystemUserFirstName,
SystemUserMiddleName,
SystemUserLastName,
SystemUserExtName,
SystemUserEmailAddress,
SystemUserRoleId
} = req.body;


    const [result] = await pool.execute(`
        INSERT INTO dbo_tblsystemusers (
            SystemUserFirstName,
            SystemUserMiddleName,
            SystemUserLastName,
            SystemUserExtName,
            SystemUserEmailAddress,
            SystemUserRoleId,
            SystemUserLoginAttempt,
            SystemUserIsActive,
            SystemUserIsDeleted,
            SystemUserCreatedAt
        )
        VALUES (?, ?, ?, ?, ?, ?, 0, 1, 0, NOW(6))
    `, [
        encrypt(SystemUserFirstName || ''),
        encrypt(SystemUserMiddleName || ''),
        encrypt(SystemUserLastName || ''),
        encrypt(SystemUserExtName || ''),
        encrypt(SystemUserEmailAddress || ''),
        SystemUserRoleId
    ]);

    res.status(201).json({
        success: true,
        userId: result.insertId
    });

} catch (error) {
    console.error(error);
    res.status(500).json({
        success: false,
        message: error.message
    });
}


});

// GET ALL USERS
router.get('/', async (req, res) => {
try {
const [rows] = await pool.query(`             SELECT *
            FROM dbo_tblsystemusers
            WHERE SystemUserIsDeleted = 0
        `);


    const users = rows.map(user => ({
        ...user,
        SystemUserFirstName: decrypt(user.SystemUserFirstName),
        SystemUserMiddleName: decrypt(user.SystemUserMiddleName),
        SystemUserLastName: decrypt(user.SystemUserLastName),
        SystemUserExtName: decrypt(user.SystemUserExtName),
        SystemUserEmailAddress: decrypt(user.SystemUserEmailAddress)
    }));

    res.json(users);

} catch (error) {
    console.error(error);
    res.status(500).json({
        success: false,
        message: error.message
    });
}


});

module.exports = router;
