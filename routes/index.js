const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: "Welcome to Asset Manager System EPU of ITC." });
});

module.exports = router;
