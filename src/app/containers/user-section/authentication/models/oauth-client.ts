import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';
import ModelHasTimestamps from '../../../../ship/parents/models/model-has-timestamps.js';

@Entity('oauth_clients')
export default class OauthClient extends ModelHasTimestamps {
  @PrimaryGeneratedColumn()
  id!: number;
  
  @Column()
  user_id?: number;
  
  @Column()
  name!: string;
  
  @Column()
  secret?: string;
  
  @Column()
  provider?: string;
  
  @Column()
  redirect!: string;
  
  @Column()
  personal_access_client!: boolean;
  
  @Column()
  password_client!: boolean;
  
  @Column()
  revoked!: boolean;
}