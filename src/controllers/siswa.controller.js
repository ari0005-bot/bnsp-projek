const { Siswa, User, LayananPendidikan, Nilai } = require("../db/models");
const { Op } = require("sequelize");

const SiswaController = {
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search, kelas } = req.query;
      const offset = (page - 1) * limit;

      const whereClause = {};

      if (search) {
        whereClause[Op.or] = [
          { nama: { [Op.like]: `%${search}%` } },
          { alamat: { [Op.like]: `%${search}%` } },
        ];
      }

      if (kelas) {
        whereClause.kelas = kelas;
      }

      const { count, rows } = await Siswa.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: User,
            attributes: ["id", "username", "email", "role"],
          },
          {
            model: LayananPendidikan,
            attributes: ["id", "namaLayanan", "jenisLayanan", "status"],
          },
          {
            model: Nilai,
            attributes: ["id", "grade", "semester", "tahunAjaran"],
          },
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [["nama", "ASC"]],
      });

      res.status(200).json({
        success: true,
        message: "Data siswa berhasil diambil",
        data: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      });
    } catch (error) {
      console.error("Get all siswa error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;

      const siswa = await Siswa.findByPk(id, {
        include: [
          {
            model: User,
            attributes: ["id", "username", "email", "role"],
          },
          {
            model: LayananPendidikan,
            include: [
              {
                model: require("../db/models").MataPelajaran,
                attributes: ["id", "namaMapel", "kodeMapel"],
              },
            ],
          },
          {
            model: Nilai,
            include: [
              {
                model: require("../db/models").MataPelajaran,
                attributes: ["id", "namaMapel", "kodeMapel"],
              },
            ],
          },
        ],
      });

      if (!siswa) {
        return res.status(404).json({
          success: false,
          message: "Siswa tidak ditemukan",
        });
      }

      res.status(200).json({
        success: true,
        message: "Data siswa berhasil diambil",
        data: siswa,
      });
    } catch (error) {
      console.error("Get siswa by ID error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async create(req, res) {
    try {
      const { nama, kelas, alamat } = req.body;

      if (!nama || !kelas) {
        return res.status(400).json({
          success: false,
          message: "Nama dan kelas harus diisi",
        });
      }

      const newSiswa = await Siswa.create({
        nama,
        kelas,
        alamat,
      });

      const siswaWithAssociations = await Siswa.findByPk(newSiswa.id, {
        include: [
          {
            model: User,
            attributes: ["id", "username", "email", "role"],
          },
        ],
      });

      res.status(201).json({
        success: true,
        message: "Siswa berhasil dibuat",
        data: siswaWithAssociations,
      });
    } catch (error) {
      console.error("Create siswa error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { nama, kelas, alamat } = req.body;

      const siswa = await Siswa.findByPk(id);

      if (!siswa) {
        return res.status(404).json({
          success: false,
          message: "Siswa tidak ditemukan",
        });
      }

      if (req.user.role !== "admin") {
        return res.status(403).json({
          success: false,
          message: "Hanya admin yang dapat mengupdate data siswa",
        });
      }

      await siswa.update({
        nama,
        kelas,
        alamat,
      });

      const updatedSiswa = await Siswa.findByPk(id, {
        include: [
          {
            model: User,
            attributes: ["id", "username", "email", "role"],
          },
        ],
      });

      res.status(200).json({
        success: true,
        message: "Data siswa berhasil diperbarui",
        data: updatedSiswa,
      });
    } catch (error) {
      console.error("Update siswa error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;

      const siswa = await Siswa.findByPk(id);

      if (!siswa) {
        return res.status(404).json({
          success: false,
          message: "Siswa tidak ditemukan",
        });
      }

      if (req.user.role !== "admin") {
        return res.status(403).json({
          success: false,
          message: "Hanya admin yang dapat menghapus data siswa",
        });
      }

      await siswa.destroy();

      res.status(200).json({
        success: true,
        message: "Siswa berhasil dihapus",
      });
    } catch (error) {
      console.error("Delete siswa error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getStatistics(req, res) {
    try {
      const totalSiswa = await Siswa.count();

      const siswaPerKelas = await Siswa.findAll({
        attributes: [
          "kelas",
          [
            require("sequelize").fn("COUNT", require("sequelize").col("id")),
            "jumlah",
          ],
        ],
        group: ["kelas"],
        raw: true,
      });

      res.status(200).json({
        success: true,
        message: "Statistik siswa berhasil diambil",
        data: {
          totalSiswa,
          siswaPerKelas,
        },
      });
    } catch (error) {
      console.error("Get siswa statistics error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
};

module.exports = SiswaController;
