'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Siswa extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      models.Siswa.hasMany(models.User, { foreignKey: 'siswaId' });
      models.Siswa.hasMany(models.LayananPendidikan, { foreignKey: 'siswaId' });
      models.Siswa.hasMany(models.Nilai, { foreignKey: 'siswaId' });
    }
  }
  Siswa.init({
    nama: DataTypes.STRING,
    kelas: DataTypes.STRING,
    alamat: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Siswa',
    tableName: 'siswa'
  });
  return Siswa;
};