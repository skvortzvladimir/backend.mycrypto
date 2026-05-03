import {Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation} from 'typeorm';
import ModelHasTimestamps from '../../../../ship/parents/models/model-has-timestamps.js';
import { User } from '../../../user-section/user/models/user.js';
import { Exchanger } from '../../exchanger/models/exchanger.js';
import type { ReviewStatusEnum } from '../enums/review-status-enum.js';

@Entity('reviews')
@Index('reviews_user_exchanger_unique', ['user_id', 'exchanger_id'], { unique: true })
export class Review extends ModelHasTimestamps { 
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  description!: string;

  @Column()
  status!: ReviewStatusEnum;

  @Column()
  user_id!: number;

  @Column()
  exchanger_id!: number;

  @ManyToOne(() => User)
  @JoinColumn({name: 'user_id'})
  user!: Relation<User>;

  @ManyToOne(() => Exchanger)
  @JoinColumn({name: 'exchanger_id'})
  exchanger!: Relation<Exchanger>;
}