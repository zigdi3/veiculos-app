import { expect } from 'chai';
import { DataSource } from 'typeorm';
import { initDatabase } from '../src/database';
import { VehicleService } from '../src/service/VehicleService';

describe('VehicleService', () => {
  let service: VehicleService;
  let dataSource: DataSource;

  before(async () => {
    dataSource = await initDatabase();
    service = new VehicleService(dataSource);
  });

  after(async () => {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
    }
  });

  beforeEach(async () => {
    const repo = (service as any).vehicleRepository;
    await repo.clear();
  });

  it('should create and retrieve a vehicle', async () => {
    const newVehicle = await service.create({
      placa: 'ABC1234',
      chassi: 'CHASSI123456789',
      renavam: 'RENAVAM123456',
      modelo: 'Civic',
      marca: 'Honda',
      ano: 2020
    });

    expect(newVehicle.id).to.exist;
    expect(newVehicle.placa).to.equal('ABC1234');

    const retrieved = await service.findById(newVehicle.id!);
    expect(retrieved).to.deep.include({
      placa: 'ABC1234',
      modelo: 'Civic',
      ano: 2020
    });
  });

  it('should update a vehicle', async () => {
    const vehicle = await service.create({
      placa: 'XYZ9876',
      chassi: 'CHASSI987654321',
      renavam: 'RENAVAM987654',
      modelo: 'Corolla',
      marca: 'Toyota',
      ano: 2019
    });

    const updated = await service.update(vehicle.id!, { ano: 2021, modelo: 'Corolla Hybrid' });
    expect(updated).to.exist;
    expect(updated!.ano).to.equal(2021);
    expect(updated!.modelo).to.equal('Corolla Hybrid');
  });

  it('should delete a vehicle', async () => {
    const vehicle = await service.create({
      placa: 'DEL1111',
      chassi: 'CHASSIDEL111111',
      renavam: 'RENAVAMDEL111',
      modelo: 'DeleteMe',
      marca: 'Test',
      ano: 2022
    });

    const existsBefore = await service.findById(vehicle.id!);
    expect(existsBefore).to.not.be.null;

    const success = await service.delete(vehicle.id!);
    expect(success).to.be.true;

    const existsAfter = await service.findById(vehicle.id!);
    expect(existsAfter).to.be.null;
  });

  it('should return all vehicles', async () => {
    await service.create({
      placa: 'VEH1',
      chassi: 'CH1',
      renavam: 'RN1',
      modelo: 'Model1',
      marca: 'Brand1',
      ano: 2020
    });
    await service.create({
      placa: 'VEH2',
      chassi: 'CH2',
      renavam: 'RN2',
      modelo: 'Model2',
      marca: 'Brand2',
      ano: 2021
    });

    const vehicles = await service.findAll();
    expect(vehicles).to.have.lengthOf(2);
    expect(vehicles[0].placa).to.equal('VEH1');
    expect(vehicles[1].placa).to.equal('VEH2');
  });

  it('should return null for non-existent ID', async () => {
    const result = await service.findById(99999);
    expect(result).to.be.null;
  });
});