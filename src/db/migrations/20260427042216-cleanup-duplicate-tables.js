'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // Drop duplicate tables with 's' suffix
    await queryInterface.dropTable('MataPelajaranS');
    await queryInterface.dropTable('Nilais');
    await queryInterface.dropTable('Products');
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
