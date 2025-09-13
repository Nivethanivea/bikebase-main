import { Request, Response } from 'express';
import authService from '../services/authService';

class AuthController {
  private authService = authService;

  public async register(req: Request, res: Response): Promise<void> {
    try {
      const { username, password, email } = req.body;
      const user = await this.authService.register(username, password, email);
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ message: error?.message || 'Registration failed' });
    }
  }

  public async login(req: Request, res: Response): Promise<void> {
    try {
      const { username, password } = req.body;
      const { user, token } = await this.authService.login(username, password);
      res.status(200).json({ token, user });
    } catch (error: any) {
      res.status(401).json({ message: error?.message || 'Login failed' });
    }
  }
}

export default new AuthController();