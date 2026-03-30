const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // We use the URI stored in your environment variables for stealth
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[SYSTEM]: Reality database online. Node: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[SYSTEM ERROR]: Connection failed. Reality desynchronized: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;