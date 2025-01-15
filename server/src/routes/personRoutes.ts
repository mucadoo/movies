import express = require('express');
import { getPeople, getPersonById, createPerson, updatePerson, deletePerson } from '../controllers/personController';

const router = express.Router();

router.get('/people', getPeople);
router.get('/people/:id', getPersonById);
router.post('/people', createPerson);
router.put('/people/:id', updatePerson);
router.delete('/people/:id', deletePerson);

export default router;
