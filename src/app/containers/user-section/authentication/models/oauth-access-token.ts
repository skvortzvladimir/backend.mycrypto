import {Column, Entity, PrimaryColumn} from 'typeorm';
import ModelHasTimestamps from '../../../../ship/parents/models/model-has-timestamps.js';
import DayJsTimestampCast from '../../../../ship/casts/day-js-timestamp-cast.js';

@Entity('oauth_access_tokens')
export default class OauthAccessToken extends ModelHasTimestamps {
  protected casts = {
    expires_at: DayJsTimestampCast,
  };
  
  @PrimaryColumn()
  id!: string;
  
  @Column()
  user_id?: number;
  
  @Column()
  client_id!: number;
  
  @Column()
  name?: string;
  
  @Column()
  scopes?: string;
  
  @Column()
  revoked!: boolean;
  
  @Column()
  expires_at?: string;
}