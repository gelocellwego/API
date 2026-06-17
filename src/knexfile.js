require('dotenv').config();
require('dotenv').config();

console.log('DB_CONNECTION:',
    process.env.VELOBYVELOX_DB_CONNECTION);

const { decrypt } = require('./utility/encryption');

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

module.exports = {
    development: {
        client: 'mysql2',
        connection: {
            host: config.server,
            port: Number(config.port),
            user: config.user,
            password: config.password,
            database: config.database
        },
        migrations: {
            directory: [
                './database/migrations/DBO/SystemUser',
                './database/migrations/DBO/Client',
                './database/migrations/DBO/Role'
            ]
        }
    }
};