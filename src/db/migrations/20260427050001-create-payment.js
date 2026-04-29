'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('payment', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      transactionId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: 'transaction',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      gateway: {
        type: Sequelize.ENUM('midtrans', 'xendit', 'doku', 'stripe'),
        allowNull: false,
        defaultValue: 'midtrans'
      },
      paymentType: {
        type: Sequelize.ENUM('credit_card', 'bank_transfer', 'ewallet', 'qr_code', 'cstore'),
        allowNull: true
      },
      paymentRef: {
        type: Sequelize.STRING,
        allowNull: true
      },
      approvalCode: {
        type: Sequelize.STRING,
        allowNull: true
      },
      bank: {
        type: Sequelize.STRING,
        allowNull: true
      },
      vaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      billKey: {
        type: Sequelize.STRING,
        allowNull: true
      },
      bcaVaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      permataVaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      bniVaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      briVaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      cimbVaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      mandiriVaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      otherVaNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      echannel: {
        type: Sequelize.STRING,
        allowNull: true
      },
      paymentAmounts: {
        type: Sequelize.JSON,
        allowNull: true
      },
      fraudStatus: {
        type: Sequelize.ENUM('accept', 'challenge', 'deny'),
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('pending', 'settlement', 'cancel', 'expire', 'failure'),
        defaultValue: 'pending'
      },
      rawResponse: {
        type: Sequelize.JSON,
        allowNull: true
      },
      callbackReceivedAt: {
        type: Sequelize.DATE,
        allowNull: true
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

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('payment');
  }
};
