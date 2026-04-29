const express = require('express');
const router = express.Router();
const LayananPendidikanController = require('../controllers/layananPendidikan.controller');
const AuthMiddleware = require('../middleware/auth.middleware');

router.get('/', AuthMiddleware.authenticate, LayananPendidikanController.getAll);
router.get('/my-services', AuthMiddleware.authenticate, LayananPendidikanController.getByUser);
router.get('/:id', AuthMiddleware.authenticate, LayananPendidikanController.getById);

router.post('/', AuthMiddleware.authenticate, LayananPendidikanController.create);
router.put('/:id', AuthMiddleware.authenticate, LayananPendidikanController.update);
router.delete('/:id', AuthMiddleware.authenticate, LayananPendidikanController.delete);

module.exports = router;
