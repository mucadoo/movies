const { Vote, Movie } = require('../models');

// Get all votes
exports.getAllVotes = async (req, res) => {
    try {
        const votes = await Vote.findAll({
            include: [Movie],
        });
        res.status(200).json(votes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create or update a vote based on movie and email
exports.createOrUpdateVote = async (req, res) => {
    try {
        const { email, movieId, grade } = req.body;
        let vote = await Vote.findOne({
            where: { email, movieId },
        });
        if (vote) {
            vote.grade = grade;
            await vote.save();
            res.status(200).json(vote);
        } else {
            vote = await Vote.create(req.body);
            res.status(201).json(vote);
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
