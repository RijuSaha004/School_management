const express = require('express');
// const { body, query } = require('express-validator');
const { addSchool, listSchools } = require('../controller/schoolController.js');

const router = express.Router();

// POST /addSchool
router.post('/addSchool', addSchool);

// GET /listSchools?latitude=xx&longitude=yy
router.get('/listSchools', listSchools);

module.exports = router;
