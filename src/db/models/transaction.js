const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Transaction extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Transaction.belongsTo(models.User, { foreignKey: 'userId' });
      Transaction.belongsTo(models.LayananPendidikan, { foreignKey: 'layananPendidikanId' });
      Transaction.belongsTo(models.Siswa, { foreignKey: 'siswaId' });
      Transaction.hasOne(models.Payment, { foreignKey: 'transactionId' });
    }
  }

  Transaction.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'user',
        key: 'id'
      }
    },
    layananPendidikanId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'layanan_pendidikan',
        key: 'id'
      }
    },
    siswaId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'siswa',
        key: 'id'
      }
    },
    biaya: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending', 'paid', 'failed', 'expired', 'refunded'),
      defaultValue: 'pending'
    },
    paymentMethod: {
      type: DataTypes.ENUM('transfer', 'ewallet', 'credit_card', 'qr_code', 'retail'),
      allowNull: true
    },
    paymentRef: {
      type: DataTypes.STRING,
      allowNull: true
    },
    gatewayRef: {
      type: DataTypes.STRING,
      allowNull: true
    },
    expiredAt: {
      type: DataTypes.DATE,
      allowNull: false
    },
    paidAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Transaction',
    tableName: 'transaction'
  });

  return Transaction;
};
