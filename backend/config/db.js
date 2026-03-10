const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);

        // Seed default clubs
        const seedClubs = require('./seeder');
        await seedClubs();
    } catch (error) {
        console.log(`\n===========================================`);
        console.log(`Local MongoDB not found. Falling back to In-Memory Database...`);

        try {
            const mongoServer = await MongoMemoryServer.create();
            const mongoUri = mongoServer.getUri();

            const conn = await mongoose.connect(mongoUri);
            console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);

            // Seed default clubs
            const seedClubs = require('./seeder');
            await seedClubs();

            console.log(`===========================================\n`);
        } catch (memError) {
            console.error(`Failed to start in-memory database: ${memError.message}`);
        }
    }
};

module.exports = connectDB;
