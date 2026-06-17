require('dotenv').config();

const mysql = require('mysql2/promise');
const { decrypt } = require('../utility/encryption');

const encryptedConnection =
    process.env.VELOBYVELOX_DB_CONNECTION;

const connectionString =
    decrypt(encryptedConnection);

const config = Object.fromEntries(
    connectionString
        .split(';')
        .filter(Boolean)
        .map(item => {
            const [key, value] = item.split('=');
            return [key.toLowerCase(), value];
        })
);

const pool = mysql.createPool({
    host: config.server,
    port: Number(config.port),
    user: config.user,
    password: config.password,
    database: config.database,
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;