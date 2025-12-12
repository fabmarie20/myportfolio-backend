const express = require('express');
const router = express.Router();
const qualCtrl = require('../controllers/qualification.controller');

router.get('/', qualCtrl.getAllQualifications);
router.get('/:id', qualCtrl.getQualificationById);
router.post('/', qualCtrl.createQualification);
router.put('/:id', qualCtrl.updateQualification);
router.delete('/:id', qualCtrl.deleteQualification);
router.delete('/', qualCtrl.deleteAllQualifications);

module.exports = router;
