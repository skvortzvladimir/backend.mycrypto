import type {Dayjs} from 'dayjs';
import dayjs, {type ManipulateType, type OpUnitType, type QUnitType} from 'dayjs';
import HasClassName from '../mixins/has-class-name.js';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
import { TimezoneType } from '../enums/timezone-type.js';
import appConfig from '../../../configs/app-config.js';
import type { DateTime } from '../types/date-time.js';

export default class DateTimeService extends HasClassName {
  public static DEFAULT_DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
  public static UTC_DATETIME_FORMAT = 'YYYY-MM-DDTHH:mm:ssZ';
  private static TARGET_TIMEZONE = appConfig.timezone;
  private static UNIVERSAL_TIMEZONE = TimezoneType.UNIVERSAL;
  private static IS_BOOTED = false;
  
  private isUsingTargetTimezone: boolean;
  private dateTime: DateTime;
  private isBuilt: boolean;
  
  constructor(dateTime: DateTime) {
    super();
    this.isUsingTargetTimezone = true;
    this.dateTime = dateTime;
    this.isBuilt = false;
  }
  
  public static now(): DateTimeService {
    return DateTimeService.from(dayjs());
  }
  
  public static nowUTC(): DateTimeService {
    return DateTimeService.from(dayjs.utc());
  }
  
  public static from(dateTime: DateTime | DateTimeService): DateTimeService {
    if (!dateTime) {
      throw new Error('Нельзя передавать пустую дату для инициализации');
    }
    
    if (dateTime instanceof DateTimeService) {
      if (!dateTime.dateTime) {
        throw new Error('Нельзя передавать пустую дату для инициализации');
      }
      
      return new DateTimeService(dateTime.dateTime.toString());
    }
    
    return new DateTimeService(dateTime.toString());
  }
  
  public toDateTimeString(): string {
    return this.toDayjs().format(DateTimeService.DEFAULT_DATETIME_FORMAT);
  }
  
  public toDateTimeUTCString(): string {
    return this.toDayjs().format(DateTimeService.UTC_DATETIME_FORMAT);
  }
  
  public toDate(): Date {
    return this.toDayjs().toDate();
  }
  
  public toTimestamp(): number {
    /** возвращает количество миллисекунд с начала Unix Epoch */
    return this.toDayjs().valueOf();
  }
  
  public toUnix(): number {
    /** возвращает количество секунд с начала Unix Epoch */
    return this.toDayjs().unix();
  }
  
  public diffInYears(other: DateTime | DateTimeService): number {
    return this.diff(other, 'years');
  }
  
  public diffInMonths(other: DateTime | DateTimeService): number {
    return this.diff(other, 'months');
  }
  
  public diffInHours(other: DateTime | DateTimeService): number {
    return this.diff(other, 'hours');
  }
  
  public diffInMinutes(other: DateTime | DateTimeService): number {
    return this.diff(other, 'minutes');
  }
  
  public diffInSeconds(other: DateTime | DateTimeService): number {
    return this.diff(other, 'seconds');
  }
  
  public diff(other: DateTime | DateTimeService, unit?: QUnitType | OpUnitType, float?: boolean): number {
    const otherDayjs = DateTimeService.from(other).toDayjs();
    return this.toDayjs().diff(otherDayjs, unit, float);
  }
  
  public isAfterOrEqual(other: DateTime | DateTimeService): boolean {
    return this.isAfter(other) || this.isEqual(other);
  }
  
  public isBeforeOrEqual(other: DateTime | DateTimeService): boolean {
    return this.isBefore(other) || this.isEqual(other);
  }
  
  public isAfter(other: DateTime | DateTimeService): boolean {
    return this.toDayjs().isAfter(DateTimeService.from(other).toDayjs());
  }
  
  public isBefore(other: DateTime | DateTimeService): boolean {
    return this.toDayjs().isBefore(DateTimeService.from(other).toDayjs());
  }
  
  public isEqual(other: DateTime | DateTimeService): boolean {
    return this.toDayjs().isSame(DateTimeService.from(other).toDayjs());
  }
  
  public addSeconds(value: number): this {
    return this.add(value, 'seconds');
  }
  
  public addMinutes(value: number): this {
    return this.add(value, 'minutes');
  }
  
  public addHours(value: number): this {
    return this.add(value, 'hours');
  }
  
  public addDays(value: number): this {
    return this.add(value, 'days');
  }
  
  public addMonths(value: number): this {
    return this.add(value, 'months');
  }
  
  public addYears(value: number): this {
    return this.add(value, 'years');
  }
  
  public subSeconds(value: number): this {
    return this.sub(value, 'seconds');
  }
  
  public subMinutes(value: number): this {
    return this.sub(value, 'minutes');
  }
  
  public subHours(value: number): this {
    return this.sub(value, 'hours');
  }
  
  public subDays(value: number): this {
    return this.sub(value, 'days');
  }
  
  public subYears(value: number): this {
    return this.sub(value, 'years');
  }
  
  public add(value: number, unit?: ManipulateType): this {
    this.build();
    this.dateTime = (this.dateTime as Dayjs).add(value, unit)
    return this.requireRebuild();
  }
  
  public sub(value: number, unit?: ManipulateType): this {
    this.build();
    this.dateTime = (this.dateTime as Dayjs).subtract(value, unit)
    return this.requireRebuild();
  }
  
  public toDayjs(): Dayjs {
    return this.build().dateTime as Dayjs;
  }
  
  public build(): this {
    DateTimeService.prepareIfNeeded();
    
    if (!this.isBuilt) {
      /**
      * Важно: dayjs.urc() парсит дату как дату из Universal Timezone (+0)
      * Данный класс в целом работает так, что на входе все даты из Universal Timezone (+0),
      * а на выходе интерпретация в нужный timezone (текущий или Universal)
      */
      this.dateTime = dayjs.utc(this.dateTime);
      
      if (this.isUsingTargetTimezone) {
        this.dateTime = this.dateTime.tz(DateTimeService.TARGET_TIMEZONE);
      } else {
        this.dateTime = this.dateTime.tz(DateTimeService.UNIVERSAL_TIMEZONE);
      }
      
      this.isBuilt = true;
    }
    
    return this.checkBuildWasCorrect();
  }
  
  public usingTargetTimezone(): this {
    this.isUsingTargetTimezone = true;
    return this.requireRebuild();
  }
  
  public usingUniversalTimezone(): this {
    this.isUsingTargetTimezone = false;
    return this.requireRebuild();
  }
  
  private checkBuildWasCorrect(): this {
    if (!(this.dateTime instanceof dayjs)) {
      const message = `DateTimeService: сборка Dayjs-экземпляра выполнена неверно: this.dateTime = ${
        this.dateTime}`;
        throw new Error(message);
      }
      
      return this;
    }
    
    private static prepareIfNeeded(): void {
      if (!this.IS_BOOTED) {
        this.boot();
      }
    }
    
    public static boot(): void {
      dayjs.extend(utc);
      dayjs.extend(timezone);
    }
    
    private requireRebuild(): this {
      this.isBuilt = false;
      return this;
    }
  };