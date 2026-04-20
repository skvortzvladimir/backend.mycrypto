import {Column, Entity, JoinTable, ManyToMany, OneToOne, PrimaryGeneratedColumn, type Relation} from 'typeorm';
import {Role} from '../../authorization/models/Role.js';
import ModelHasTimestamps from '../../../../ship/parents/models/model-has-timestamps.js';
import { UserConfirmation } from '../../authorization/models/UserConfirmation.js';

@Entity('users')
export class User extends ModelHasTimestamps {
  @PrimaryGeneratedColumn()
  id!: number;
  
  @Column({unique: true})
  email!: string;
  
  @Column({unique: true})
  username!: string;
  
  @Column({select: false})
  password!: string;
  
  @OneToOne(() => UserConfirmation, (userConfirmation) => userConfirmation.user)
  userConfirmation!: Relation<UserConfirmation>;

  @ManyToMany(() => Role, (role) => role.users, {
    cascade: true,
    eager: true,
  })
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
  roles!: Role[];
  
  public hasRole(roleName: string): boolean {
    if (this.roles.length === 0) return false;
    
    for (const role of this.roles) {
      if (role.name === roleName) {
        return true;
      }
    }
    
    return false;
  }
}