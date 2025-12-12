const Qualification = require('../models/qualification.model');

exports.getAllQualifications = async (req, res) => {
  const quals = await Qualification.find();
  res.json(quals);
};

exports.getQualificationById = async (req, res) => {
  const qual = await Qualification.findById(req.params.id);
  if (!qual) return res.status(404).json({ message: 'Qualification not found' });
  res.json(qual);
};

exports.createQualification = async (req, res) => {
  const qual = await Qualification.create(req.body);
  res.status(201).json(qual);
};

exports.updateQualification = async (req, res) => {
  const qual = await Qualification.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!qual) return res.status(404).json({ message: 'Qualification not found' });
  res.json(qual);
};

exports.deleteQualification = async (req, res) => {
  const qual = await Qualification.findByIdAndDelete(req.params.id);
  if (!qual) return res.status(404).json({ message: 'Qualification not found' });
  res.json({ message: 'Qualification deleted' });
};

exports.deleteAllQualifications = async (req, res) => {
  await Qualification.deleteMany({});
  res.json({ message: 'All qualifications deleted' });
};
