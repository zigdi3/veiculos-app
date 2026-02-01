import { DataSource } from 'typeorm';
import { VehicleEntity } from '../entity/Vehicle.entity';

export class VehicleService {
  private vehicleRepository;

  constructor(private dataSource: DataSource) {
    this.vehicleRepository = this.dataSource.getRepository(VehicleEntity);
  }

  async findAll(): Promise<VehicleEntity[]> {
    return this.vehicleRepository.find();
  }

  async findById(id: number): Promise<VehicleEntity | null> {
    return this.vehicleRepository.findOneBy({ id });
  }

  async create(vehicleData: Partial<VehicleEntity>): Promise<VehicleEntity> {
    const vehicle = this.vehicleRepository.create(vehicleData);
    return this.vehicleRepository.save(vehicle);
  }

  async update(id: number, vehicleData: Partial<VehicleEntity>): Promise<VehicleEntity | null> {
    await this.vehicleRepository.update(id, vehicleData);
    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.vehicleRepository.delete(id);
    return result.affected !== null && result.affected !== undefined && result.affected > 0;
  }
}