const express = require('express');
const router = express.Router();
const personController = require('../controllers/personController');

router.get('/people', personController.getPeople);
router.get('/people/:id', personController.getPersonById);
router.post('/people', personController.createPerson);
router.put('/people/:id', personController.updatePerson);
router.delete('/people/:id', personController.deletePerson);

module.exports = router;
