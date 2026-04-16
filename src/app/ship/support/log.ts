import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import Storage from './storage.js';
import type { HashMap } from '../contracts/hash-map.js';
import DateTimeService from '../services/date-time-service.js';

const logPath = Storage.logPath();

const winstonLogger = winston.createLogger({
  level: 'debug',
  levels: winston.config.syslog.levels,
  format: winston.format.combine(
    winston.format.json(),
    winston.format.timestamp(),
  ),
  transports: [
    new DailyRotateFile({
      dirname: logPath,
      filename: 'app-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxFiles: '14d',
      level: 'debug',
    }),
  ],
});

export default class Log {
  public static debug(message: string, data?: HashMap): void {
    winstonLogger.debug(message, this.generateMeta(data));
  }
  
  public static info(message: string, data?: HashMap): void {
    winstonLogger.info(message, this.generateMeta(data));
  }
  
  public static notice(message: string, data?: HashMap): void {
    winstonLogger.notice(message, this.generateMeta(data));
  }
  
  public static warning(message: string, data?: HashMap): void {
    winstonLogger.warning(message, this.generateMeta(data));
  }
  
  public static error(message: string, data?: HashMap): void {
    winstonLogger.error(message, this.generateMeta(data));
  }
  
  public static critical(message: string, data?: HashMap): void {
    winstonLogger.crit(message, this.generateMeta(data));
  }
  
  public static alert(message: string, data?: HashMap): void {
    winstonLogger.alert(message, this.generateMeta(data));
  }
  
  public static emergency(message: string, data?: HashMap): void {
    winstonLogger.emerg(message, this.generateMeta(data));
  }
  
  private static generateMeta(data?: HashMap): HashMap {
    return {
      timestamp: DateTimeService.now().toDateTimeString(),
      data: data,
    };
  }
};