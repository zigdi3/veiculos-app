import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('vehicles')
export class VehicleEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 10, unique: true })
  placa!: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  chassi!: string;

  @Column({ type: 'varchar', length: 20, unique: true })
  renavam!: string;

  @Column({ type: 'varchar', length: 50 })
  modelo!: string;

  @Column({ type: 'varchar', length: 50 })
  marca!: string;

  @Column({ type: 'int' })
  ano!: number;
}