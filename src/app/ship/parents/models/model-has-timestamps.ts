import {AfterInsert, AfterLoad, AfterUpdate, BeforeInsert, BeforeUpdate, Column, CreateDateColumn, UpdateDateColumn} from 'typeorm';
import Model from './model.js';
import DayJsTimestampCast from '../../casts/day-js-timestamp-cast.js';
import DateTimeService from '../../services/date-time-service.js';

export default abstract class ModelHasTimestamps extends Model {
  @CreateDateColumn()
  created_at!: Date;
  @UpdateDateColumn()
  updated_at!: Date;
  
  private hiddenTimestampCasts = {
    created_at: DayJsTimestampCast,
    updated_at: DayJsTimestampCast,
  };
  
  @AfterLoad()
  applyTimestampsCastsAfterLoad() {
    this.applyGetCasts(this.hiddenTimestampCasts);
  }
  
  @BeforeInsert()
  applyTimestampsCastsBeforeInsert() {
    this.applyTimestampsCastsBeforeInsertOrUpdate();
  }
  
  @BeforeUpdate()
  applyTimestampsCastsBeforeUpdate() {
    this.applyTimestampsCastsBeforeInsertOrUpdate();
  }
  
  @AfterInsert()
  applyTimestampsCastsAfterInsert() {
    this.applyGetCasts(this.hiddenTimestampCasts);
  }
  
  @AfterUpdate()
  applyTimestampsCastsAfterUpdate() {
    this.applyGetCasts(this.hiddenTimestampCasts);
  }
  
  private applyTimestampsCastsBeforeInsertOrUpdate(): void {
    if (!this.created_at) {
      this.created_at = DateTimeService.now() as any;
    }
    
    this.updated_at = DateTimeService.now() as any;
    
    this.applySetCasts(this.hiddenTimestampCasts);
  }
};