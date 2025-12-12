const Contact = require('../models/contact.model');

// GET /api/contacts
exports.getAllContacts = async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
};

// GET /api/contacts/:id
exports.getContactById = async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  res.json(contact);
};

// POST /api/contacts
exports.createContact = async (req, res) => {
  const contact = await Contact.create(req.body);
  res.status(201).json(contact);
};

// PUT /api/contacts/:id
exports.updateContact = async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  res.json(contact);
};

// DELETE /api/contacts/:id
exports.deleteContact = async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  res.json({ message: 'Contact deleted' });
};

// DELETE /api/contacts
exports.deleteAllContacts = async (req, res) => {
  await Contact.deleteMany({});
  res.json({ message: 'All contacts deleted' });
};
