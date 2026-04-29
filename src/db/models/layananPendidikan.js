'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class LayananPendidikan extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      models.LayananPendidikan.belongsTo(models.User, { foreignKey: 'userId' });
      models.LayananPendidikan.belongsTo(models.Siswa, { foreignKey: 'siswaId' });
      models.LayananPendidikan.belongsTo(models.MataPelajaran, { foreignKey: 'mataPelajaranId' });
      models.LayananPendidikan.hasOne(models.Transaction, { foreignKey: 'layananPendidikanId' });
    }
  }
  LayananPendidikan.init({
    namaLayanan: {
      type: DataTypes.STRING,
      allowNull: false
    },
    deskripsi: {
      type: DataTypes.TEXT
    },
    jenisLayanan: {
      type: DataTypes.ENUM('bimbingan', 'les_private', 'pengayaan', 'remedial', 'ekstrakurikuler'),
      allowNull: false
    },
    mataPelajaranId: {
      type: DataTypes.INTEGER
    },
    biaya: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    durasiJam: {
      type: DataTypes.INTEGER,
      defaultValue: 1
    },
    status: {
      type: DataTypes.ENUM('aktif', 'nonaktif', 'selesai'),
      defaultValue: 'aktif'
    },
    tanggalMulai: {
      type: DataTypes.DATE
    },
    tanggalSelesai: {
      type: DataTypes.DATE
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    siswaId: {
      type: DataTypes.INTEGER
    },
    isPaid: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    paidAt: {
      type: DataTypes.DATE
    },
    transactionId: {
      type: DataTypes.INTEGER
    }
  }, {
    sequelize,
    modelName: 'LayananPendidikan',
    tableName: 'layanan_pendidikan'
  });
  return LayananPendidikan;
};