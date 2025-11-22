const express = require('express');
const router = express.Router();
const path = require('path');

// ✅ Importa o modelo Notification
const Notification = require(path.resolve(__dirname, '../controllers/models/notification'));
const authMiddleware = require(path.resolve(__dirname, '../utils/authMiddleware'));

// 🔹 Listar todas as notificações
router.get('/', authMiddleware(['teacher', 'student']), async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    console.error('Erro ao listar notificações:', err);
    res.status(500).json({ error: 'Erro ao buscar notificações' });
  }
});

// 🔹 Criar nova notificação (somente professor)
router.post('/', authMiddleware(['teacher']), async (req, res) => {
  try {
    const { title, message, imageUrl, isScheduled, scheduledAt } = req.body;
    const notification = await Notification.create({
      title,
      message,
      imageUrl,
      isScheduled,
      scheduledAt,
      createdBy: req.user.id
    });
    res.json(notification);
  } catch (err) {
    console.error('Erro ao criar notificação:', err);
    res.status(500).json({ error: 'Erro ao criar notificação' });
  }
});

// 🔹 Deletar notificação
router.delete('/:id', authMiddleware(['teacher']), async (req, res) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notificação removida com sucesso!' });
  } catch (err) {
    console.error('Erro ao deletar notificação:', err);
    res.status(500).json({ error: 'Erro ao deletar notificação' });
  }
});

module.exports = router;
