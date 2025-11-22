const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('file'), (req, res) => {
  // retorna caminho relativo
  const url = `${process.env.SERVER_URL || 'http://localhost:5000'}/uploads/${req.file.filename}`;
  res.json({ url });
});

module.exports = router;
