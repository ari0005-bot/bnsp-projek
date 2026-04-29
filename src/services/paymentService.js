const MIDTRANS_CLIENT_KEY = "SB-Mid-client-YOUR_CLIENT_KEY";
const MIDTRANS_SERVER_KEY = "SB-Mid-server-YOUR_SERVER_KEY";
const MIDTRANS_API_URL = "https://api.sandbox.midtrans.com/v2";

let paymentData = {};

const generateOrderId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `ORDER-${timestamp}-${random}`;
};

export const createPaymentTransaction = async (transactionDetails) => {
  try {
    const orderId = generateOrderId();

    const payload = {
      transaction_details: {
        order_id: orderId,
        gross_amount: transactionDetails.amount,
      },
      customer_details: {
        first_name: transactionDetails.customerName,
        email: transactionDetails.customerEmail,
        phone: transactionDetails.customerPhone,
      },
      item_details: transactionDetails.items || [
        {
          id: "EVENT-FEE",
          price: transactionDetails.amount,
          quantity: 1,
          name: transactionDetails.itemName || "Biaya Pendaftaran Event",
        },
      ],
      callbacks: {
        finish: `${window.location.origin}/payment/finish`,
        error: `${window.location.origin}/payment/error`,
        pending: `${window.location.origin}/payment/pending`,
      },
      expiry: {
        unit: "minutes",
        duration: 30,
      },
    };

    paymentData[orderId] = {
      ...transactionDetails,
      orderId,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("paymentData", JSON.stringify(paymentData));

    const mockResponse = {
      token: `mock-token-${orderId}`,
      redirect_url: `https://app.sandbox.midtrans.com/snap/v2/vtweb/${orderId}`,
      order_id: orderId,
    };

    return {
      success: true,
      data: mockResponse,
    };
  } catch (error) {
    console.error("Error creating payment transaction:", error);
    return {
      success: false,
      message: "Gagal membuat transaksi pembayaran",
    };
  }
};

export const openPaymentPopup = (token) => {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", MIDTRANS_CLIENT_KEY);
    script.onload = () => {
      const paymentModal = document.createElement("div");
      paymentModal.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; justify-content: center; align-items: center;">
          <div style="background: white; padding: 2rem; border-radius: 10px; max-width: 400px; width: 90%;">
            <h3>Payment Gateway Demo</h3>
            <p>Ini adalah simulasi payment gateway Midtrans.</p>
            <p>Amount: Rp ${JSON.parse(localStorage.getItem("currentPayment") || "{}").amount || 0}</p>
            <div style="margin-top: 1rem;">
              <button onclick="this.closest('div').parentElement.remove(); window.resolvePayment({status: 'success'})" style="background: green; color: white; padding: 10px 20px; border: none; border-radius: 5px; margin-right: 10px;">Bayar (Success)</button>
              <button onclick="this.closest('div').parentElement.remove(); window.resolvePayment({status: 'failed'})" style="background: red; color: white; padding: 10px 20px; border: none; border-radius: 5px;">Batal</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(paymentModal);

      window.resolvePayment = (result) => {
        document.body.removeChild(paymentModal);
        resolve(result);
      };
    };
    script.onerror = () => {
      reject(new Error("Failed to load Midtrans Snap"));
    };
    document.head.appendChild(script);
  });
};

export const checkPaymentStatus = (orderId) => {
  const payments = JSON.parse(localStorage.getItem("paymentData") || "{}");
  return payments[orderId] || null;
};

export const updatePaymentStatus = (orderId, status, additionalData = {}) => {
  const payments = JSON.parse(localStorage.getItem("paymentData") || "{}");
  if (payments[orderId]) {
    payments[orderId] = {
      ...payments[orderId],
      status,
      ...additionalData,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem("paymentData", JSON.stringify(payments));
  }
};

export const getUserTransactions = (userEmail) => {
  const payments = JSON.parse(localStorage.getItem("paymentData") || "{}");
  return Object.values(payments).filter(
    (payment) => payment.customerEmail === userEmail,
  );
};

export const refundTransaction = async (orderId, reason) => {
  try {
    const payments = JSON.parse(localStorage.getItem("paymentData") || "{}");
    if (payments[orderId]) {
      payments[orderId].status = "refunded";
      payments[orderId].refundReason = reason;
      payments[orderId].refundedAt = new Date().toISOString();
      localStorage.setItem("paymentData", JSON.stringify(payments));

      return {
        success: true,
        message: "Refund berhasil diproses",
      };
    }
    return {
      success: false,
      message: "Transaksi tidak ditemukan",
    };
  } catch (error) {
    console.error("Error processing refund:", error);
    return {
      success: false,
      message: "Gagal memproses refund",
    };
  }
};

export default {
  createPaymentTransaction,
  openPaymentPopup,
  checkPaymentStatus,
  updatePaymentStatus,
  getUserTransactions,
  refundTransaction,
};
