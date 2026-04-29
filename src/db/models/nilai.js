'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Nilai extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      models.Nilai.belongsTo(models.Siswa, { foreignKey: 'siswaId' });
      models.Nilai.belongsTo(models.MataPelajaran, { foreignKey: 'mataPelajaranId' });
    }
  }
  Nilai.init({
    tugas: DataTypes.DECIMAL,
    uts: DataTypes.DECIMAL,
    uas: DataTypes.DECIMAL,
    nilaiAkhir: DataTypes.DECIMAL,
    grade: DataTypes.STRING,
    semester: DataTypes.STRING,
    tahunAjaran: DataTypes.STRING,
    catatan: DataTypes.TEXT,
    siswaId: DataTypes.INTEGER,
    mataPelajaranId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Nilai',
    tableName: 'nilai'
  });
  return Nilai;
};