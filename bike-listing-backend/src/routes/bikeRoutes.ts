import { Router } from 'express';
import BikeController from '../controllers/bikeController';
import authMiddleware from '../middlewares/authMiddleware';

const router = Router();
const bikeController = new BikeController();

// Create a new bike listing
router.post('/', authMiddleware, bikeController.createBike);

// Get all bike listings
router.get('/', bikeController.getAllBikes);

// Get a specific bike listing by ID
router.get('/:id', bikeController.getBikeById);

// Update a bike listing by ID
router.put('/:id', authMiddleware, bikeController.updateBike);

// Delete a bike listing by ID
router.delete('/:id', authMiddleware, bikeController.deleteBike);

export default router;