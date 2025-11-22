const express = require("express");
const router = express.Router();
const path = require("path");

// ✅ Caminhos absolutos para compatibilidade
const Student = require(path.resolve(
  __dirname,
  "../controllers/models/Student"
));
const Notification = require(path.resolve(
  __dirname,
  "../controllers/models/notification"
));
const Competition = require(path.resolve(
  __dirname,
  "../controllers/models/Competition"
));
const Transaction = require(path.resolve(
  __dirname,
  "../controllers/models/Transaction"
));
const authMiddleware = require(path.resolve(
  __dirname,
  "../utils/authMiddleware"
));

// criar aluno
router.post("/students", authMiddleware(["teacher"]), async (req, res) => {
  const payload = req.body;
  payload.createdBy = req.user.id;
  const student = await Student.create(payload);
  res.json(student);
});

// criar notificação (com upload de imagem feito via /files)
router.post("/notifications", authMiddleware(["teacher"]), async (req, res) => {
  const { title, message, imageUrl, isScheduled, scheduledAt } = req.body;
  const n = await Notification.create({
    title,
    message,
    imageUrl,
    isScheduled,
    scheduledAt,
    createdBy: req.user.id,
  });
  // se não for agendada, enviar push para todos os professores/alunos (implemente filtro)
  // chamada a serviço de push aqui...
  res.json(n);
});

// criar competição
router.post("/competitions", authMiddleware(["teacher"]), async (req, res) => {
  const { title, date, description, imageUrl } = req.body;
  const c = await Competition.create({
    title,
    date,
    description,
    imageUrl,
    createdBy: req.user.id,
  });
  res.json(c);
});

// transação (finanças)
router.post("/transactions", authMiddleware(["teacher"]), async (req, res) => {
  const t = await Transaction.create({ ...req.body, createdBy: req.user.id });
  res.json(t);
});

module.exports = router;
