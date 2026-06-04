const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/auth.middleware');
const perfilController = require('../controllers/perfil.controller');

router.use(requireAuth);

router.get('/', perfilController.getMe);
router.put('/', perfilController.updateMe);
router.get('/direcciones', perfilController.getDirecciones);
router.post('/direcciones', perfilController.addDireccion);
router.put('/direcciones/:id', perfilController.updateDireccion);
router.delete('/direcciones/:id', perfilController.deleteDireccion);
router.patch('/direcciones/:id/principal', perfilController.setPrincipal);
router.delete('/cuenta', perfilController.deleteAccount);

module.exports = router;
