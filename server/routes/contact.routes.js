const express = require('express');
const router = express.Router();
const contactCtrl = require('../controllers/contact.controller');

// /api/contacts
router.get('/', contactCtrl.getAllContacts);
router.get('/:id', contactCtrl.getContactById);
router.post('/', contactCtrl.createContact);
router.put('/:id', contactCtrl.updateContact);
router.delete('/:id', contactCtrl.deleteContact);
router.delete('/', contactCtrl.deleteAllContacts);

module.exports = router;
