const mongoose = require('mongoose');
require('dotenv').config();

const connectionString = process.env.DB_CONNECTION_STRING || 'mongodb://localhost:27017';
const dbName = process.env.DB_NAME || 'TodoTaskDb';

const initializeDB = async () => {
    try {
        await mongoose.connect(`${connectionString}/${dbName}`);
        console.log('MongoDB connection has been established successfully.');
    } catch (error) {
        console.error('Database connection error. Ensure MongoDB is running:', error.message);
    }
};

module.exports = { initializeDB };
