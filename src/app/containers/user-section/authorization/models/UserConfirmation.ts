import {Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, type Relation} from 'typeorm';
import Model from '../../../../ship/parents/models/model.js';
import { User } from '../../user/models/user.js';

@Entity('user_confirmation')
export class UserConfirmation extends Model {
  @PrimaryGeneratedColumn()
  id!: number;
  
  @Column()
  user_id!: number;
  
  @Column()
  code!: number;
  
  @Column({ default: false })
  is_confirmed!: boolean;
  
  @OneToOne(() => User)
  @JoinColumn({name: 'user_id'})
  user!: Relation<User>;
}
