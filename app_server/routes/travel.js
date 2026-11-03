const express = require('express');
const router = express.Router();

const ctrlTravel = require('../controllers/travlr');

router.get('/', ctrlTravel.travel);

module.exports = router;