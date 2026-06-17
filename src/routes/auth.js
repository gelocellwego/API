const express = require('express');
const router = express.Router();

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const pool = require('../config/db');

const {
decrypt
} = require('../utility/encryption');

router.post('/login', async (req, res) => {


try {

    const {
        Username,
        Password
    } = req.body;

    if (!Username || !Password) {

        return res.status(400).json({
            success: false,
            message: 'Username and Password are required'
        });
    }

    const [rows] = await pool.execute(`
        SELECT
            suc.SystemUserCredentialId,
            suc.SystemUserId,
            suc.SystemUserUsername,
            suc.SystemUserPassword,

            su.SystemUserFirstName,
            su.SystemUserMiddleName,
            su.SystemUserLastName,
            su.SystemUserExtName,
            su.SystemUserEmailAddress,
            su.SystemUserRoleId,
            su.SystemUserIsActive,

            r.RoleName

        FROM dbo_tblsystemusercredentials suc

        INNER JOIN dbo_tblsystemusers su
            ON suc.SystemUserId = su.SystemUserId

        INNER JOIN dbo_tblroles r
            ON su.SystemUserRoleId = r.RoleId
    `);

    const user = rows.find(
        row =>
            decrypt(row.SystemUserUsername)
            === Username
    );

    if (!user) {

        return res.status(401).json({
            success: false,
            message: 'Invalid username or password'
        });
    }

    const validPassword =
        await bcrypt.compare(
            Password,
            user.SystemUserPassword
        );

    if (!validPassword) {

        return res.status(401).json({
            success: false,
            message: 'Invalid username or password'
        });
    }

    const token = jwt.sign(
        {
            userId: user.SystemUserId,
            roleId: user.SystemUserRoleId,
            roleName: user.RoleName
        },
        process.env.VELOBYVELOX_JWT_KEY,
        {
            expiresIn: '8h'
        }
    );

    res.json({
        success: true,
        message: 'Login successful',
        token,

        user: {
            id: user.SystemUserId,
            firstName: user.SystemUserFirstName,
            middleName: user.SystemUserMiddleName,
            lastName: user.SystemUserLastName,
            extName: user.SystemUserExtName,
            email: user.SystemUserEmailAddress,
            roleId: user.SystemUserRoleId,
            roleName: user.RoleName
        }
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
