require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ✅ Caminhos ajustados
const authRoutes = require(__dirname + "/src/routes/auth.js");
const studentRoutes = require(__dirname + "/src/routes/student.js");
const teacherRoutes = require(__dirname + "/src/routes/teacher.js");
const notificationRoutes = require(__dirname + "/src/routes/notification.js");
const fileRoutes = require(__dirname + "/src/routes/files.js");

// ✅ Aplicando rotas
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/files", fileRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB conectado");
    app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
  })
  .catch((err) => console.error("❌ Erro ao conectar ao MongoDB:", err));
