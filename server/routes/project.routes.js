const express = require('express');
const router = express.Router();
const projectCtrl = require('../controllers/project.controller');

router.get('/', projectCtrl.getAllProjects);
router.get('/:id', projectCtrl.getProjectById);
router.post('/', projectCtrl.createProject);
router.put('/:id', projectCtrl.updateProject);
router.delete('/:id', projectCtrl.deleteProject);
router.delete('/', projectCtrl.deleteAllProjects);

module.exports = router;
