const Club = require('../models/Club');

const seedClubs = async () => {
    try {
        const defaultClubs = [
            { club_name: 'NSS Club', description: 'National Service Scheme', club_type: 'Social Service' },
            { club_name: 'YRC Club', description: 'Youth Red Cross', club_type: 'Social Service' },
            { club_name: 'Technical / Coding Club', description: 'Coding and Technology', club_type: 'Technical' },
            { club_name: 'Cultural Club', description: 'Music, Dance and Arts', club_type: 'Cultural' },
            { club_name: 'Sports Club', description: 'Physical activities and sports', club_type: 'Sports' },
            { club_name: 'Entrepreneurship Club', description: 'Ideation and startups', club_type: 'Business' },
            { club_name: 'Robotics Club', description: 'Hardware and Automation', club_type: 'Technical' },
            { club_name: 'Literary Club', description: 'Reading and Writing', club_type: 'Arts' }
        ];

        for (const clubData of defaultClubs) {
            const exists = await Club.findOne({ club_name: clubData.club_name });
            if (!exists) {
                await Club.create(clubData);
                console.log(`Club created: ${clubData.club_name}`);
            }
        }
    } catch (error) {
        console.error('Error seeding clubs:', error.message);
    }
};

module.exports = seedClubs;
