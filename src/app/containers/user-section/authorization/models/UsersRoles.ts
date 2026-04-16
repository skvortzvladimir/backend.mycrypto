import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';
import Model from '../../../../ship/parents/models/model.js';

@Entity('users_roles')
export class UsersRoles extends Model {
  @PrimaryGeneratedColumn()
  id!: number;
  
  @Column()
  user_id!: number;
  
  @Column()
  role_id!: number;
  
  @Column({ nullable: true })
  created_at!: string;
  
  @Column({ nullable: true })
  finally_at!: string;
}
