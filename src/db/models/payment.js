const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Payment.belongsTo(models.Transaction, { foreignKey: 'transactionId' });
    }
  }

  Payment.init({
    transactionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'transaction',
        key: 'id'
      }
    },
    gateway: {
      type: DataTypes.ENUM('midtrans', 'xendit', 'doku', 'stripe'),
      allowNull: false,
      defaultValue: 'midtrans'
    },
    paymentType: {
      type: DataTypes.ENUM('credit_card', 'bank_transfer', 'ewallet', 'qr_code', 'cstore'),
      allowNull: true
    },
    paymentRef: {
      type: DataTypes.STRING,
      allowNull: true
    },
    approvalCode: {
      type: DataTypes.STRING,
      allowNull: true
    },
    bank: {
      type: DataTypes.STRING,
      allowNull: true
    },
    vaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    billKey: {
      type: DataTypes.STRING,
      allowNull: true
    },
    bcaVaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    permataVaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    bniVaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    briVaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    cimbVaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    mandiriVaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    otherVaNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    echannel: {
      type: DataTypes.STRING,
      allowNull: true
    },
    paymentAmounts: {
      type: DataTypes.JSON,
      allowNull: true
    },
    fraudStatus: {
      type: DataTypes.ENUM('accept', 'challenge', 'deny'),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'settlement', 'cancel', 'expire', 'failure'),
      defaultValue: 'pending'
    },
    rawResponse: {
      type: DataTypes.JSON,
      allowNull: true
    },
    callbackReceivedAt: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Payment',
    tableName: 'payment'
  });

  return Payment;
};
