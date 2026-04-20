import Task from '../parents/tasks/task.js';
import type { Response } from 'express';
import {exists, jsonTraceback} from '../helpers/helpers.js';
import type { HashMap } from '../contracts/hash-map.js';
import appConfig from '../../../configs/app-config.js';
import Log from '../support/log.js';

export default class HandleServerErrorResponseTask extends Task {
  public static async run(exception: any, response: Response): Promise<Response> {
    const traceback = jsonTraceback(exception);
    const originalStatus = exception?.status;
    const originalMessage = exception?.message;
    
    let message = originalMessage;
    const status = originalStatus ?? 500;
    
    if (!exists(message) || message === '') {
      switch (originalStatus) {
        case 400:
        message = 'Bad Request';
        break;
        
        case 401:
        message = 'Unauthorized';
        break;
        
        case 403:
        message = 'No access';
        break;
        
        case 404:
        message = 'Not found';
        break;
        
        case 422:
        message = 'Validation Failed';
        break;
        
        default:
        message = 'Internal Server Error';
      }
    }
    
    let errorInfo: HashMap = {
      message: message,
    };
    
    if (appConfig.env !== 'production') {
      errorInfo['traceback'] = traceback;
    }
    
    Log.error(message, {
      'status': status,
      'message': message,
      'originalStatus': originalStatus,
      'originalMessage': originalMessage,
      'traceback': traceback,
    });
    
    return response
    .status(status)
    .json({
      error: errorInfo,
    });
  }
}
