import { Router } from 'express';
import FavoriteController from '../controllers/favoriteController';
import authMiddleware from '../middlewares/authMiddleware';

const router = Router();
const favoriteController = new FavoriteController();

// Route to add a bike to favorites
router.post('/favorites', authMiddleware, favoriteController.addFavorite);

// Route to remove a bike from favorites
router.delete('/favorites/:bikeId', authMiddleware, favoriteController.removeFavorite);

// Route to get all favorite bikes for a user
router.get('/favorites', authMiddleware, favoriteController.getFavorites);

export default router;