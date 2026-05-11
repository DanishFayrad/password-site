const express = require('express');
const router = express.Router();
const { setMasterPassword, login, checkStatus } = require('../controllers/authController');



router.post('/set-master-password', setMasterPassword);


router.post('/login', login);


router.get('/status', checkStatus);

module.exports = router;