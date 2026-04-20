import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';
import ModelHasTimestamps from '../../../../ship/parents/models/model-has-timestamps.js';

@Entity('exchangers')
export class User extends ModelHasTimestamps {
  @PrimaryGeneratedColumn()
  id!: number;
}