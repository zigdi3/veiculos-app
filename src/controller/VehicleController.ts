import { Request, Response } from 'express';
import { DataSource } from 'typeorm';
import { VehicleService } from '../service/VehicleService';

export class VehicleController {
  private service: VehicleService;

  constructor(dataSource: DataSource) {
    this.service = new VehicleService(dataSource);
  }

  async getVehicles(_req: Request, res: Response): Promise<void> {
    try {
      const vehicles = await this.service.findAll();
      res.json(vehicles);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch vehicles' });
    }
  }

  async getVehicleById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid ID' });
        return;
      }

      const vehicle = await this.service.findById(id);
      if (!vehicle) {
        res.status(404).json({ error: 'Vehicle not found' });
        return;
      }
      res.json(vehicle);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch vehicle' });
    }
  }

  async createVehicle(req: Request, res: Response): Promise<void> {
    try {
      const newVehicle = await this.service.create(req.body);
      res.status(201).json(newVehicle);
    } catch (error) {
      res.status(400).json({ error: 'Invalid vehicle data' });
    }
  }

  async updateVehicle(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid ID' });
        return;
      }

      const updatedVehicle = await this.service.update(id, req.body);
      if (!updatedVehicle) {
        res.status(404).json({ error: 'Vehicle not found' });
        return;
      }
      res.json(updatedVehicle);
    } catch (error) {
      res.status(400).json({ error: 'Invalid vehicle data' });
    }
  }

  async deleteVehicle(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid ID' });
        return;
      }

      const success = await this.service.delete(id);
      if (!success) {
        res.status(404).json({ error: 'Vehicle not found' });
        return;
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete vehicle' });
    }
  }
}