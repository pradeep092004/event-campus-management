const pdf = require('pdf-parse');
const User = require('../models/User');
const fs = require('fs');

// @desc    Upload and Analyze Resume
// @route   POST /api/resume/upload
// @access  Private/Student
const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a file' });
        }

        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdf(dataBuffer);

        const text = data.text.toLowerCase();

        // Basic Skill Extraction Logic (NLP-lite)
        const skillLibrary = [
            'python', 'java', 'web development', 'react', 'node.js',
            'machine learning', 'ai', 'data science', 'sql', 'cpp', 'cc+',
            'html', 'css', 'javascript', 'aws', 'docker', 'problem solving',
            'coding', 'nlp', 'social service'
        ];

        const extractedSkills = skillLibrary.filter(skill => text.includes(skill.toLowerCase()));

        // Update user skills
        const user = await User.findById(req.user._id);
        if (user) {
            // Merge skills without duplicates
            user.skills = [...new Set([...user.skills, ...extractedSkills])];
            await user.save();
        }

        // Clean up uploaded file
        fs.unlinkSync(req.file.path);

        res.json({
            message: 'Resume analyzed successfully',
            skills: extractedSkills,
            text_preview: text.substring(0, 500) + '...'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error processing resume' });
    }
};

module.exports = { uploadResume };
