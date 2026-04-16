import Cast from '../parents/casts/cast.js';
import Model from '../parents/models/model.js';
import DateTimeService from '../services/date-time-service.js';

export default class DayJsTimestampCast extends Cast {
  public static get(record: Model, key: string, value: any): any {
    return DateTimeService.from(value);
  };
  
  public static set(record: Model, key: string, value: any): any {
    return DateTimeService.from(value)
    .usingUniversalTimezone()
    .toDateTimeString();
  };
};