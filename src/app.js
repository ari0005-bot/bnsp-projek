const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const db = require("./db/models");

const authRoutes = require("./routes/auth.routes");
const layananPendidikanRoutes = require("./routes/layananPendidikan.routes");
const siswaRoutes = require("./routes/siswa.routes");
const mataPelajaranRoutes = require("./routes/mataPelajaran.routes");
const paymentRoutes = require("./routes/payment.routes");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/layanan-pendidikan", layananPendidikanRoutes);
app.use("/api/siswa", siswaRoutes);
app.use("/api/mata-pelajaran", mataPelajaranRoutes);
app.use("/api/payments", paymentRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Layanan Pendidikan API is running",
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

const PORT = process.env.PORT || 5000;

db.sequelize.options.logging = false;

db.sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server berjalan di port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync database:", err);
  });
