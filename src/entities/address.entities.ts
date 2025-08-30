import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entities';

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.addresses)
  user!: User;

  @Column({ length: 255 })
  street!: string;

  @Column({ length: 100 })
  city!: string;

  @Column({ length: 100, nullable: true })
  state!: string;

  @Column({ length: 20 })
  postalCode!: string;

  @Column({ length: 100 })
  country!: string;

  @Column({ default: false })
  isDefault!: boolean;
}