'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MataPelajaran extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      models.MataPelajaran.hasMany(models.LayananPendidikan, { foreignKey: 'mataPelajaranId' });
      models.MataPelajaran.hasMany(models.Nilai, { foreignKey: 'mataPelajaranId' });
    }
  }
  MataPelajaran.init({
    kodeMapel: DataTypes.STRING,
    namaMapel: DataTypes.STRING,
    kategori: DataTypes.STRING,
    deskripsi: DataTypes.TEXT,
    jumlahJam: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'MataPelajaran',
    tableName: 'mata_pelajaran'
  });
  return MataPelajaran;
};