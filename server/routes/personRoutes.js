const express = require('express');
const router = express.Router();
const personController = require('../controllers/personController');

router.get('/people', personController.getAllPeople);
router.get('/people/search', personController.searchPeople);
router.post('/people', personController.createPerson);
router.put('/people/:id', personController.updatePerson);
router.delete('/people/:id', personController.deletePerson);

module.exports = router;
