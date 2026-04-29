const express = require('express');
const router = express.Router();
const SiswaController = require('../controllers/siswa.controller');
const AuthMiddleware = require('../middleware/auth.middleware');

router.get('/', AuthMiddleware.authenticate, SiswaController.getAll);
router.get('/statistics', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, SiswaController.getStatistics);
router.get('/:id', AuthMiddleware.authenticate, SiswaController.getById);

router.post('/', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, SiswaController.create);
router.put('/:id', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, SiswaController.update);
router.delete('/:id', AuthMiddleware.authenticate, AuthMiddleware.authorizeAdmin, SiswaController.delete);

module.exports = router;
