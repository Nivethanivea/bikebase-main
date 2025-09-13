import { Request, Response } from 'express';
import BikeService from '../services/bikeService';

class BikeController {
  private bikeService: BikeService;

  constructor() {
    this.bikeService = new BikeService();
  }

  public createBike = async (req: Request, res: Response) => {
    try {
      const bikeData = req.body;
      const newBike = await this.bikeService.createBike(bikeData);
      res.status(201).json(newBike);
    } catch (error) {
      res.status(500).json({ message: 'Error creating bike', error });
    }
  };

  public getAllBikes = async (req: Request, res: Response) => {
    try {
      const bikes = await this.bikeService.getAllBikes();
      res.status(200).json(bikes);
    } catch (error) {
      res.status(500).json({ message: 'Error retrieving bikes', error });
    }
  };

  public getBikeById = async (req: Request, res: Response) => {
    try {
      const bikeId = req.params.id;
      const bike = await this.bikeService.getBikeById(bikeId);
      if (bike) {
        res.status(200).json(bike);
      } else {
        res.status(404).json({ message: 'Bike not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error retrieving bike', error });
    }
  };

  public updateBike = async (req: Request, res: Response) => {
    try {
      const bikeId = req.params.id;
      const bikeData = req.body;
      const updatedBike = await this.bikeService.updateBike(bikeId, bikeData);
      if (updatedBike) {
        res.status(200).json(updatedBike);
      } else {
        res.status(404).json({ message: 'Bike not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error updating bike', error });
    }
  };

  public deleteBike = async (req: Request, res: Response) => {
    try {
      const bikeId = req.params.id;
      const deletedBike = await this.bikeService.deleteBike(bikeId);
      if (deletedBike) {
        res.status(204).send();
      } else {
        res.status(404).json({ message: 'Bike not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error deleting bike', error });
    }
  };
}

export default BikeController;