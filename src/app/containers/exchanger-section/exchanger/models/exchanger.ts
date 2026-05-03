import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';
import ModelHasTimestamps from '../../../../ship/parents/models/model-has-timestamps.js';
import PriceCast from '../../../../ship/casts/price-cast.js';

@Entity('exchangers')
export class Exchanger extends ModelHasTimestamps {
  protected casts = {
    you_pay_in_rub: PriceCast,
    you_receive_in_usdt: PriceCast,
    min_limit: PriceCast,
    max_limit: PriceCast,
  };
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;
  
  @Column()
  description!: string;

  @Column()
  you_pay_in_rub!: number;

  @Column()
  you_receive_in_usdt!: number;

  @Column()
  min_limit!: number;
  
  @Column()
  max_limit!: number;

  @Column({ default: false })
  is_monitoring!: boolean;
}