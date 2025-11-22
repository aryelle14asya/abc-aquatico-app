const express = require("express");
const router = express.Router();
const path = require("path");

// ✅ Todos os caminhos resolvidos via path.resolve (garante compatibilidade Windows/Linux)
const Attendance = require(path.resolve(
  __dirname,
  "../controllers/models/Attendance"
));
const Notification = require(path.resolve(
  __dirname,
  "../controllers/models/notification"
));
const Student = require(path.resolve(
  __dirname,
  "../controllers/models/Student"
));

const authMiddleware = require(path.resolve(
  __dirname,
  "../utils/authMiddleware"
));

// registrar check-in
router.post("/checkin", authMiddleware(["student"]), async (req, res) => {
  const studentId = req.user.id;
  const att = new Attendance({
    student: studentId,
    date: new Date(),
    checkIn: new Date(),
  });
  await att.save();
  res.json(att);
});

// registrar check-out
router.post("/checkout", authMiddleware(["student"]), async (req, res) => {
  const studentId = req.user.id;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let att = await Attendance.findOne({
    student: studentId,
    date: { $gte: today },
  }).sort({ createdAt: -1 });
  if (!att) return res.status(404).json({ error: "Check-in não encontrado" });
  att.checkOut = new Date();
  await att.save();
  res.json(att);
});

// feed: listar notificações
router.get("/feed", authMiddleware(["student"]), async (req, res) => {
  const notices = await Notification.find().sort({ createdAt: -1 }).limit(50);
  res.json(notices);
});

module.exports = router;
