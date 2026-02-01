import { DataSource } from 'typeorm';
import { VehicleEntity } from './entity/Vehicle.entity';

export const initDatabase = async () => {
  const dataSource = new DataSource({
    type: 'sqlite',
    database: 'database.sqlite',
    entities: [VehicleEntity],
    synchronize: true,
    logging: false
  });
  await dataSource.initialize();
  return dataSource;
};