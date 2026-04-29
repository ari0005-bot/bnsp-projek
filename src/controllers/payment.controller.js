const {
  Transaction,
  Payment,
  LayananPendidikan,
  Siswa,
  User,
} = require("../db/models");
const midtransClient = require("midtrans-client");
const dotenv = require("dotenv");

dotenv.config();

const coreApi = new midtransClient.CoreApi({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-YOUR_SERVER_KEY",
  clientKey: process.env.MIDTRANS_CLIENT_KEY || "SB-Mid-client-YOUR_CLIENT_KEY",
});

const PaymentController = {
  async createPayment(req, res) {
    try {
      const { layananPendidikanId, siswaId, paymentMethod } = req.body;

      if (!layananPendidikanId) {
        return res.status(400).json({
          success: false,
          message: "Layanan pendidikan harus dipilih",
        });
      }

      const layanan = await LayananPendidikan.findByPk(layananPendidikanId);
      if (!layanan) {
        return res.status(404).json({
          success: false,
          message: "Layanan pendidikan tidak ditemukan",
        });
      }

      if (layanan.isPaid) {
        return res.status(400).json({
          success: false,
          message: "Layanan ini sudah dibayar",
        });
      }

      const transaction = await Transaction.create({
        userId: req.user.id,
        layananPendidikanId,
        siswaId,
        biaya: layanan.biaya,
        status: "pending",
        paymentMethod,
        expiredAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
        notes: `Pembelian layanan: ${layanan.namaLayanan}`,
      });

      const chargeParams = {
        payment_type:
          paymentMethod === "credit_card" ? "credit_card" : "bank_transfer",
        transaction_details: {
          order_id: `TRX-${transaction.id}-${Date.now()}`,
          gross_amount: layanan.biaya,
          name: `Pembelian Layanan Pendidikan - ${layanan.namaLayanan}`,
          email: req.user.email,
          phone: req.user.phone || "",
        },
        credit_card:
          paymentMethod === "credit_card"
            ? {
                secure: true,
              }
            : undefined,
        customer_details: {
          first_name: req.user.username,
          email: req.user.email,
          phone: req.user.phone || "",
        },
        item_details: [
          {
            id: layanan.id,
            price: layanan.biaya,
            quantity: 1,
            name: layanan.namaLayanan,
          },
        ],
      };

      const chargeResponse = await coreApi.charge(chargeParams);

      await Payment.create({
        transactionId: transaction.id,
        gateway: "midtrans",
        paymentType: chargeResponse.payment_type,
        paymentRef: chargeResponse.transaction_id,
        status: chargeResponse.transaction_status,
        rawResponse: chargeResponse,
      });

      await transaction.update({
        gatewayRef: chargeResponse.transaction_id,
        paymentRef: chargeResponse.order_id,
      });

      res.status(201).json({
        success: true,
        message: "Transaksi berhasil dibuat",
        data: {
          transactionId: transaction.id,
          paymentUrl: chargeResponse.redirect_url,
          token: chargeResponse.token,
          vaNumbers: chargeResponse.va_numbers,
          qrCode: chargeResponse.qr_code,
          expiredAt: transaction.expiredAt,
        },
      });
    } catch (error) {
      console.error("Create payment error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async handleCallback(req, res) {
    try {
      const {
        transaction_status,
        order_id,
        fraud_status,
        payment_type,
        transaction_id,
      } = req.body;

      const transactionId = order_id.replace("TRX-", "").split("-")[0];

      const transaction = await Transaction.findByPk(transactionId);
      if (!transaction) {
        return res.status(404).json({
          success: false,
          message: "Transaksi tidak ditemukan",
        });
      }

      const payment = await Payment.findOne({
        where: { transactionId },
      });

      if (payment) {
        await payment.update({
          status: transaction_status,
          fraudStatus: fraud_status,
          paymentType: payment_type,
          callbackReceivedAt: new Date(),
          rawResponse: { ...payment.rawResponse, ...req.body },
        });
      }

      let newStatus = "pending";
      let paidAt = null;

      switch (transaction_status) {
        case "settlement":
        case "capture":
          newStatus = "paid";
          paidAt = new Date();
          break;
        case "cancel":
          newStatus = "failed";
          break;
        case "expire":
          newStatus = "expired";
          break;
        case "deny":
          newStatus = "failed";
          break;
      }

      await transaction.update({
        status: newStatus,
        paidAt,
      });

      if (newStatus === "paid") {
        await LayananPendidikan.update(
          { isPaid: true, paidAt },
          { where: { id: transaction.layananPendidikanId } },
        );
      }

      res.status(200).json({
        success: true,
        message: "Callback processed successfully",
      });
    } catch (error) {
      console.error("Callback error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getTransactionStatus(req, res) {
    try {
      const { id } = req.params;

      const transaction = await Transaction.findByPk(id, {
        include: [
          {
            model: Payment,
            attributes: ["gateway", "status", "paymentRef", "fraudStatus"],
          },
          {
            model: LayananPendidikan,
            attributes: ["id", "namaLayanan", "biaya", "jenisLayanan"],
          },
          {
            model: Siswa,
            attributes: ["id", "nama", "kelas"],
          },
          {
            model: User,
            attributes: ["id", "username", "email"],
          },
        ],
      });

      if (!transaction) {
        return res.status(404).json({
          success: false,
          message: "Transaksi tidak ditemukan",
        });
      }

      if (req.user.role !== "admin" && transaction.userId !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "Anda tidak memiliki akses ke transaksi ini",
        });
      }

      res.status(200).json({
        success: true,
        message: "Data transaksi berhasil diambil",
        data: transaction,
      });
    } catch (error) {
      console.error("Get transaction status error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getPaymentHistory(req, res) {
    try {
      const { page = 1, limit = 10, status } = req.query;
      const offset = (page - 1) * limit;

      const whereClause = { userId: req.user.id };

      if (status) {
        whereClause.status = status;
      }

      const { count, rows } = await Transaction.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: LayananPendidikan,
            attributes: ["id", "namaLayanan", "biaya", "jenisLayanan"],
          },
          {
            model: Payment,
            attributes: ["gateway", "status", "paymentRef"],
          },
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [["createdAt", "DESC"]],
      });

      res.status(200).json({
        success: true,
        message: "Riwayat pembayaran berhasil diambil",
        data: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      });
    } catch (error) {
      console.error("Get payment history error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async getAllTransactions(req, res) {
    try {
      const { page = 1, limit = 10, status, search } = req.query;
      const offset = (page - 1) * limit;

      const whereClause = {};

      if (status) {
        whereClause.status = status;
      }

      if (search) {
        whereClause[require("sequelize").Op.or] = [
          { paymentRef: { [require("sequelize").Op.like]: `%${search}%` } },
          {
            "$LayananPendidikan.namaLayanan$": {
              [require("sequelize").Op.like]: `%${search}%`,
            },
          },
        ];
      }

      const { count, rows } = await Transaction.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: User,
            attributes: ["id", "username", "email"],
          },
          {
            model: LayananPendidikan,
            attributes: ["id", "namaLayanan", "biaya", "jenisLayanan"],
          },
          {
            model: Siswa,
            attributes: ["id", "nama", "kelas"],
          },
          {
            model: Payment,
            attributes: ["gateway", "status", "paymentRef"],
          },
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [["createdAt", "DESC"]],
      });

      res.status(200).json({
        success: true,
        message: "Data transaksi berhasil diambil",
        data: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit),
        },
      });
    } catch (error) {
      console.error("Get all transactions error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async cancelTransaction(req, res) {
    try {
      const { id } = req.params;

      const transaction = await Transaction.findByPk(id);

      if (!transaction) {
        return res.status(404).json({
          success: false,
          message: "Transaksi tidak ditemukan",
        });
      }

      if (req.user.role !== "admin" && transaction.userId !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "Anda tidak memiliki akses ke transaksi ini",
        });
      }

      if (transaction.status !== "pending") {
        return res.status(400).json({
          success: false,
          message: "Transaksi tidak dapat dibatalkan",
        });
      }

      const cancelResponse = await coreApi.cancelTransaction(
        transaction.gatewayRef,
      );

      await transaction.update({
        status: "failed",
      });

      res.status(200).json({
        success: true,
        message: "Transaksi berhasil dibatalkan",
        data: cancelResponse,
      });
    } catch (error) {
      console.error("Cancel transaction error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
};

module.exports = PaymentController;
