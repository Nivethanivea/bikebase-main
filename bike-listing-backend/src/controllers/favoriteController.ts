import { Request, Response } from 'express';
import favoriteService from '../services/favoriteService';

class FavoriteController {
  private favoriteService = favoriteService;

  public addFavorite = async (req: Request, res: Response) => {
    try {
      const userId = (req.user as any).id; // Assuming user ID is stored in req.user
      const bikeId = req.body.bikeId;
      const favorite = await this.favoriteService.addFavorite(userId, bikeId);
      res.status(201).json(favorite);
    } catch (error) {
      res.status(500).json({ message: 'Error adding favorite', error });
    }
  };

  public removeFavorite = async (req: Request, res: Response) => {
    try {
      const userId = (req.user as any).id; // Assuming user ID is stored in req.user
      const bikeId = req.params.bikeId;
      await this.favoriteService.removeFavorite(userId, bikeId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: 'Error removing favorite', error });
    }
  };

  public getFavorites = async (req: Request, res: Response) => {
    try {
      const userId = (req.user as any).id; // Assuming user ID is stored in req.user
      const favorites = await this.favoriteService.getFavorites(userId);
      res.status(200).json(favorites);
    } catch (error) {
      res.status(500).json({ message: 'Error retrieving favorites', error });
    }
  };
}

export default FavoriteController;