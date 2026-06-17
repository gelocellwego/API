const userModel = require('../models/systemUser.model');

async function getUsers() {
    return await userModel.getAllUsers();
}

module.exports = {
    getUsers
};