const express = require('express');
const router = express.Router();
const PaymentController = require('../controllers/payment.controller');
const AuthMiddleware = require('../middleware/auth.middleware');


router.get('/history', AuthMiddleware.authenticate, PaymentController.getPaymentHistory);
router.get('/transaction/:id', AuthMiddleware.authenticate, PaymentController.getTransactionStatus);


router.post('/create', AuthMiddleware.authenticate, PaymentController.createPayment);
router.post('/callback', PaymentController.handleCallback); // No auth - Midtrans callback
router.put('/cancel/:id', AuthMiddleware.authenticate, PaymentController.cancelTransaction);


router.get('/transactions', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, PaymentController.getAllTransactions);

module.exports = router;
