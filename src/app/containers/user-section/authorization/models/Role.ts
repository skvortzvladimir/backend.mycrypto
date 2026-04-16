import {Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn} from 'typeorm';
import {User} from '../../user/models/user.js';
import ModelHasTimestamps from '../../../../ship/parents/models/model-has-timestamps.js';

@Entity('roles')
export class Role extends ModelHasTimestamps {
  @PrimaryGeneratedColumn()
  id!: number;
  
  @Column()
  name!: string;
  
  @Column()
  display_name!: string;
  
  @Column()
  description!: string;
  
  @ManyToMany(() => User)
  @JoinTable({
    name: 'users_roles',
    joinColumn: {
      name: 'user_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'role_id',
      referencedColumnName: 'id',
    },
  })
  users!: User[];
}
