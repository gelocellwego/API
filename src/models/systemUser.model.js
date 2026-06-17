const pool = require('../config/db');

async function getAllUsers() {
    const [rows] = await pool.query(
        'SELECT * FROM dbo_tblsystemusers'
    );

    return rows;
}

module.exports = {
    getAllUsers
};