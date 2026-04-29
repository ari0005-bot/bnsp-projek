'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('layanan_pendidikan', 'isPaid', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });

    await queryInterface.addColumn('layanan_pendidikan', 'paidAt', {
      type: Sequelize.DATE,
      allowNull: true
    });

    await queryInterface.addColumn('layanan_pendidikan', 'transactionId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'transaction',
        key: 'id'
      },
      onUpdate: 'SET NULL',
      onDelete: 'SET NULL'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('layanan_pendidikan', 'isPaid');
    await queryInterface.removeColumn('layanan_pendidikan', 'paidAt');
    await queryInterface.removeColumn('layanan_pendidikan', 'transactionId');
  }
};
