const crypto = require('crypto');

function decrypt(cipherText) {
    const key = Buffer.from(
        process.env.VELOBYVELOX_ENCRYPTION_KEY,
        'utf8'
    );

    const iv = Buffer.from(
        process.env.VELOBYVELOX_ENCRYPTION_IV,
        'utf8'
    );

    const decipher = crypto.createDecipheriv(
        'aes-256-cbc',
        key,
        iv
    );

    let decrypted = decipher.update(
        cipherText,
        'base64',
        'utf8'
    );

    decrypted += decipher.final('utf8');

    return decrypted;
}

function encrypt(text) {
    const key = Buffer.from(
        process.env.VELOBYVELOX_ENCRYPTION_KEY,
        'utf8'
    );

    const iv = Buffer.from(
        process.env.VELOBYVELOX_ENCRYPTION_IV,
        'utf8'
    );

    const cipher = crypto.createCipheriv(
        'aes-256-cbc',
        key,
        iv
    );

    let encrypted = cipher.update(
        text,
        'utf8',
        'base64'
    );

    encrypted += cipher.final('base64');

    return encrypted;
}

module.exports = {
    encrypt,
    decrypt
};