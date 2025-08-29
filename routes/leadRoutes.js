const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const { jwtHandler } = require("../middleware/jwtHandler");

router.post('/create',jwtHandler, leadController.createLead);
router.get('/', jwtHandler, leadController.getAllLeads);
router.get('/:id',jwtHandler, leadController.getLeadById);
router.put('/edit/:id',jwtHandler, leadController.updateLead);

module.exports = router;
