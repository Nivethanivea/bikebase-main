import { Router } from 'express';
import authController from '../controllers/authController';

const router = Router();

// User registration route
router.post('/register', (req, res) => authController.register(req, res));

// User login route
router.post('/login', (req, res) => authController.login(req, res));

export default router;