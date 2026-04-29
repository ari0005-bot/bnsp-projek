'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('nilai', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      tugas: {
        type: Sequelize.DECIMAL
      },
      uts: {
        type: Sequelize.DECIMAL
      },
      uas: {
        type: Sequelize.DECIMAL
      },
      nilaiAkhir: {
        type: Sequelize.DECIMAL
      },
      grade: {
        type: Sequelize.STRING
      },
      semester: {
        type: Sequelize.STRING
      },
      tahunAjaran: {
        type: Sequelize.STRING
      },
      catatan: {
        type: Sequelize.TEXT
      },
      siswaId: {
        type: Sequelize.INTEGER
      },
      mataPelajaranId: {
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('nilai');
  }
};