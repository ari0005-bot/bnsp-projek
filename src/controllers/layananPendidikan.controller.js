const {
  LayananPendidikan,
  User,
  Siswa,
  MataPelajaran,
} = require("../db/models");
const { Op } = require("sequelize");

const LayananPendidikanController = {
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search, status, jenisLayanan } = req.query;
      const offset = (page - 1) * limit;

      const whereClause = {};

      if (search) {
        whereClause[Op.or] = [
          { namaLayanan: { [Op.like]: `%${search}%` } },
          { deskripsi: { [Op.like]: `%${search}%` } },
        ];
      }

      if (status) {
        whereClause.status = status;
      }

      if (jenisLayanan) {
        whereClause.jenisLayanan = jenisLayanan;
      }

      const { count, rows } = await LayananPendidikan.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: User,
            attributes: ["id", "username", "email"],
          },
          {
            model: Siswa,
            attributes: ["id", "nama", "kelas"],
          },
          {
            model: MataPelajaran,
            attributes: ["id", "namaMapel", "kodeMapel"],
          },
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [["createdAt", "DESC"]],
      });

      res.status(200).json({
        success: true,
        message: "Data layanan pendidikan berhasil diambil",
        data: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      });
    } catch (error) {
      console.error("Get all layanan pendidikan error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;

      const layanan = await LayananPendidikan.findByPk(id, {
        include: [
          {
            model: User,
            attributes: ["id", "username", "email"],
          },
          {
            model: Siswa,
            attributes: ["id", "nama", "kelas", "alamat"],
          },
          {
            model: MataPelajaran,
            attributes: ["id", "namaMapel", "kodeMapel", "kategori"],
          },
        ],
      });

      if (!layanan) {
        return res.status(404).json({
          success: false,
          message: "Layanan pendidikan tidak ditemukan",
        });
      }

      res.status(200).json({
        success: true,
        message: "Data layanan pendidikan berhasil diambil",
        data: layanan,
      });
    } catch (error) {
      console.error("Get layanan pendidikan by ID error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async create(req, res) {
    try {
      const {
        namaLayanan,
        deskripsi,
        jenisLayanan,
        mataPelajaranId,
        biaya,
        durasiJam,
        status = "aktif",
        tanggalMulai,
        tanggalSelesai,
        siswaId,
      } = req.body;

      if (!namaLayanan || !jenisLayanan) {
        return res.status(400).json({
          success: false,
          message: "Nama layanan dan jenis layanan harus diisi",
        });
      }

      const newLayanan = await LayananPendidikan.create({
        namaLayanan,
        deskripsi,
        jenisLayanan,
        mataPelajaranId,
        biaya,
        durasiJam,
        status,
        tanggalMulai,
        tanggalSelesai,
        siswaId,
        userId: req.user.id,
      });

      const layananWithAssociations = await LayananPendidikan.findByPk(
        newLayanan.id,
        {
          include: [
            {
              model: User,
              attributes: ["id", "username", "email"],
            },
            {
              model: Siswa,
              attributes: ["id", "nama", "kelas"],
            },
            {
              model: MataPelajaran,
              attributes: ["id", "namaMapel", "kodeMapel"],
            },
          ],
        },
      );

      res.status(201).json({
        success: true,
        message: "Layanan pendidikan berhasil dibuat",
        data: layananWithAssociations,
      });
    } catch (error) {
      console.error("Create layanan pendidikan error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const {
        namaLayanan,
        deskripsi,
        jenisLayanan,
        mataPelajaranId,
        biaya,
        durasiJam,
        status,
        tanggalMulai,
        tanggalSelesai,
        siswaId,
      } = req.body;

      const layanan = await LayananPendidikan.findByPk(id);

      if (!layanan) {
        return res.status(404).json({
          success: false,
          message: "Layanan pendidikan tidak ditemukan",
        });
      }

      if (req.user.role !== "admin" && layanan.userId !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "Anda tidak memiliki izin untuk mengubah layanan ini",
        });
      }

      await layanan.update({
        namaLayanan,
        deskripsi,
        jenisLayanan,
        mataPelajaranId,
        biaya,
        durasiJam,
        status,
        tanggalMulai,
        tanggalSelesai,
        siswaId,
      });

      const updatedLayanan = await LayananPendidikan.findByPk(id, {
        include: [
          {
            model: User,
            attributes: ["id", "username", "email"],
          },
          {
            model: Siswa,
            attributes: ["id", "nama", "kelas"],
          },
          {
            model: MataPelajaran,
            attributes: ["id", "namaMapel", "kodeMapel"],
          },
        ],
      });

      res.status(200).json({
        success: true,
        message: "Layanan pendidikan berhasil diperbarui",
        data: updatedLayanan,
      });
    } catch (error) {
      console.error("Update layanan pendidikan error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;

      const layanan = await LayananPendidikan.findByPk(id);

      if (!layanan) {
        return res.status(404).json({
          success: false,
          message: "Layanan pendidikan tidak ditemukan",
        });
      }

      if (req.user.role !== "admin" && layanan.userId !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "Anda tidak memiliki izin untuk menghapus layanan ini",
        });
      }

      await layanan.destroy();

      res.status(200).json({
        success: true,
        message: "Layanan pendidikan berhasil dihapus",
      });
    } catch (error) {
      console.error("Delete layanan pendidikan error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getByUser(req, res) {
    try {
      const { page = 1, limit = 10, status } = req.query;
      const offset = (page - 1) * limit;

      const whereClause = { userId: req.user.id };

      if (status) {
        whereClause.status = status;
      }

      const { count, rows } = await LayananPendidikan.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Siswa,
            attributes: ["id", "nama", "kelas"],
          },
          {
            model: MataPelajaran,
            attributes: ["id", "namaMapel", "kodeMapel"],
          },
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [["createdAt", "DESC"]],
      });

      res.status(200).json({
        success: true,
        message: "Data layanan pendidikan user berhasil diambil",
        data: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      });
    } catch (error) {
      console.error("Get layanan pendidikan by user error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
};

module.exports = LayananPendidikanController;
