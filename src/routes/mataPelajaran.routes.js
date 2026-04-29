const express = require('express');
const router = express.Router();
const MataPelajaranController = require('../controllers/mataPelajaran.controller');
const AuthMiddleware = require('../middleware/auth.middleware');

router.get('/', AuthMiddleware.authenticate, MataPelajaranController.getAll);
router.get('/statistics', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, MataPelajaranController.getStatistics);
router.get('/kategori/:kategori', AuthMiddleware.authenticate, MataPelajaranController.getByKategori);
router.get('/:id', AuthMiddleware.authenticate, MataPelajaranController.getById);

router.post('/', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, MataPelajaranController.create);
router.put('/:id', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, MataPelajaranController.update);
router.delete('/:id', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, MataPelajaranController.delete);

module.exports = router;
