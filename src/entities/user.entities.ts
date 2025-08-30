import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
    Index,
  } from 'typeorm';
  import { Order } from './order.entities';
  import { CartItem } from './cartitem.entities';
  import { WishlistItem } from './wishlistitems.entities';
  import { Address } from './address.entities';
  import { CreditTransaction } from './credittransaction.entities';
  
  @Entity('users')
  @Index('idx_users_email', ['email'], { unique: true })
  @Index('idx_users_role', ['role'])
  export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;
  
    @Column({ length: 100, nullable: true })
    firstName!: string;
  
    @Column({ length: 100, nullable: true })
    lastName!: string;
  
    @Column({ unique: true, length: 255 })
    email!: string;
  
    @Column({ length: 255, select: false })
    passwordHash!: string;
  
    @Column({ length: 20, nullable: true })
    phone!: string;
  
    @Column({
      type: 'enum',
      enum: ['customer', 'admin', 'seller'],
      default: 'customer',
    })
    role!: 'customer' | 'admin' | 'seller';
  
    @Column({ default: false })
    isEmailVerified!: boolean;
  
    @Column({ nullable: true })
    verificationToken!: string;
  
    @Column({ nullable: true })
    resetPasswordToken!: string;
  
    @Column({ type: 'timestamp', nullable: true })
    resetPasswordExpires!: Date;
  
    @Column({ type: 'decimal', default: 0, precision: 10, scale: 2 })
    creditBalance!: number;
  
    @OneToMany(() => Address, (address) => address.user, { cascade: true })
    addresses!: Address[];
  
    @OneToMany(() => Order, (order) => order.user, { cascade: true })
    orders!: Order[];
  
    @OneToMany(() => CartItem, (cartItem) => cartItem.user, { cascade: true, eager: true })
    cartItems!: CartItem[];
  
    @OneToMany(() => WishlistItem, (wishlistItem) => wishlistItem.user, { cascade: true })
    wishlistItems!: WishlistItem[];
  
    @OneToMany(() => CreditTransaction, (transaction) => transaction.user, { cascade: true })
    creditTransactions!: CreditTransaction[];
  
    @CreateDateColumn()
    createdAt!: Date;
  
    @UpdateDateColumn()
    updatedAt!: Date;
  }