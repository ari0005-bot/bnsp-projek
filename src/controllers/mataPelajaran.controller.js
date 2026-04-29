const { MataPelajaran, LayananPendidikan, Nilai } = require("../db/models");
const { Op } = require("sequelize");

const MataPelajaranController = {
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search, kategori } = req.query;
      const offset = (page - 1) * limit;

      const whereClause = {};

      if (search) {
        whereClause[Op.or] = [
          { namaMapel: { [Op.like]: `%${search}%` } },
          { kodeMapel: { [Op.like]: `%${search}%` } },
          { kategori: { [Op.like]: `%${search}%` } },
        ];
      }

      if (kategori) {
        whereClause.kategori = kategori;
      }

      const { count, rows } = await MataPelajaran.findAndCountAll({
        where: whereClause,
        include: [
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
        order: [["namaMapel", "ASC"]],
      });

      res.status(200).json({
        success: true,
        message: "Data mata pelajaran berhasil diambil",
        data: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      });
    } catch (error) {
      console.error("Get all mata pelajaran error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;

      const mataPelajaran = await MataPelajaran.findByPk(id, {
        include: [
          {
            model: LayananPendidikan,
            include: [
              {
                model: require("../db/models").User,
                attributes: ["id", "username", "email"],
              },
            ],
          },
          {
            model: Nilai,
            include: [
              {
                model: require("../db/models").Siswa,
                attributes: ["id", "nama", "kelas"],
              },
            ],
          },
        ],
      });

      if (!mataPelajaran) {
        return res.status(404).json({
          success: false,
          message: "Mata pelajaran tidak ditemukan",
        });
      }

      res.status(200).json({
        success: true,
        message: "Data mata pelajaran berhasil diambil",
        data: mataPelajaran,
      });
    } catch (error) {
      console.error("Get mata pelajaran by ID error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async create(req, res) {
    try {
      const { kodeMapel, namaMapel, kategori, deskripsi, jumlahJam } = req.body;

      if (!kodeMapel || !namaMapel) {
        return res.status(400).json({
          success: false,
          message: "Kode mapel dan nama mapel harus diisi",
        });
      }

      const existingMapel = await MataPelajaran.findOne({
        where: { kodeMapel },
      });

      if (existingMapel) {
        return res.status(409).json({
          success: false,
          message: "Kode mata pelajaran sudah terdaftar",
        });
      }

      const newMataPelajaran = await MataPelajaran.create({
        kodeMapel,
        namaMapel,
        kategori,
        deskripsi,
        jumlahJam,
      });

      const mataPelajaranWithAssociations = await MataPelajaran.findByPk(
        newMataPelajaran.id,
      );

      res.status(201).json({
        success: true,
        message: "Mata pelajaran berhasil dibuat",
        data: mataPelajaranWithAssociations,
      });
    } catch (error) {
      console.error("Create mata pelajaran error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { kodeMapel, namaMapel, kategori, deskripsi, jumlahJam } = req.body;

      const mataPelajaran = await MataPelajaran.findByPk(id);

      if (!mataPelajaran) {
        return res.status(404).json({
          success: false,
          message: "Mata pelajaran tidak ditemukan",
        });
      }

      if (req.user.role !== "admin") {
        return res.status(403).json({
          success: false,
          message: "Hanya admin yang dapat mengupdate data mata pelajaran",
        });
      }

      if (kodeMapel && kodeMapel !== mataPelajaran.kodeMapel) {
        const existingMapel = await MataPelajaran.findOne({
          where: { kodeMapel },
        });

        if (existingMapel) {
          return res.status(409).json({
            success: false,
            message: "Kode mata pelajaran sudah terdaftar",
          });
        }
      }

      await mataPelajaran.update({
        kodeMapel,
        namaMapel,
        kategori,
        deskripsi,
        jumlahJam,
      });

      const updatedMataPelajaran = await MataPelajaran.findByPk(id);

      res.status(200).json({
        success: true,
        message: "Data mata pelajaran berhasil diperbarui",
        data: updatedMataPelajaran,
      });
    } catch (error) {
      console.error("Update mata pelajaran error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;

      const mataPelajaran = await MataPelajaran.findByPk(id);

      if (!mataPelajaran) {
        return res.status(404).json({
          success: false,
          message: "Mata pelajaran tidak ditemukan",
        });
      }

      if (req.user.role !== "admin") {
        return res.status(403).json({
          success: false,
          message: "Hanya admin yang dapat menghapus data mata pelajaran",
        });
      }

      const relatedLayanan = await LayananPendidikan.count({
        where: { mataPelajaranId: id },
      });

      const relatedNilai = await Nilai.count({
        where: { mataPelajaranId: id },
      });

      if (relatedLayanan > 0 || relatedNilai > 0) {
        return res.status(400).json({
          success: false,
          message:
            "Tidak dapat menghapus mata pelajaran yang masih digunakan dalam layanan atau nilai",
        });
      }

      await mataPelajaran.destroy();

      res.status(200).json({
        success: true,
        message: "Mata pelajaran berhasil dihapus",
      });
    } catch (error) {
      console.error("Delete mata pelajaran error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getByKategori(req, res) {
    try {
      const { kategori } = req.params;

      const mataPelajaran = await MataPelajaran.findAll({
        where: { kategori },
        order: [["namaMapel", "ASC"]],
      });

      res.status(200).json({
        success: true,
        message: `Data mata pelajaran kategori ${kategori} berhasil diambil`,
        data: mataPelajaran,
      });
    } catch (error) {
      console.error("Get mata pelajaran by kategori error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getStatistics(req, res) {
    try {
      const totalMapel = await MataPelajaran.count();

      const mapelPerKategori = await MataPelajaran.findAll({
        attributes: [
          "kategori",
          [
            require("sequelize").fn("COUNT", require("sequelize").col("id")),
            "jumlah",
          ],
        ],
        group: ["kategori"],
        raw: true,
      });

      res.status(200).json({
        success: true,
        message: "Statistik mata pelajaran berhasil diambil",
        data: {
          totalMapel,
          mapelPerKategori,
        },
      });
    } catch (error) {
      console.error("Get mata pelajaran statistics error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
};

module.exports = MataPelajaranController;
