const express = require('express');
const router = express.Router();
const filmographyController = require('../controllers/filmographyController');

router.post('/filmographies/link', filmographyController.linkPersonToMovie);
router.post('/filmographies/unlink', filmographyController.unlinkPersonFromMovie);

module.exports = router;
