import express, { Application } from 'express';
import cors from 'cors';
import { VehicleController } from './controller/VehicleController';
import { initDatabase } from './database';

export const App = async (): Promise<Application> => {
  const dataSource = await initDatabase();

  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());

  const vehicleController = new VehicleController(dataSource);

  app.get('/vehicles', vehicleController.getVehicles.bind(vehicleController));
  app.get('/vehicles/:id', vehicleController.getVehicleById.bind(vehicleController));
  app.post('/vehicles', vehicleController.createVehicle.bind(vehicleController));
  app.put('/vehicles/:id', vehicleController.updateVehicle.bind(vehicleController));
  app.delete('/vehicles/:id', vehicleController.deleteVehicle.bind(vehicleController));

  app.use('*', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  return app;
};