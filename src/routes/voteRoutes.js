const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');

router.post('/confirm', voteController.registerVote);
router.post('/status', voteController.checkVoteStatus);

module.exports = router;