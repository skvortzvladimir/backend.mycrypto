import type { NextFunction, Response } from 'express';
import ValidationRequest from '../parents/requests/request.js';
import type Request from '../contracts/request.js';
import type PortoBaseParentInterface from '../contracts/porto-base-parent-interface.js';
import {singleton} from '../helpers/helpers.js';
import ValidatorService from '../services/validator-service.js';

const validationMiddleware: Function = function<T extends ValidationRequest>(cls: PortoBaseParentInterface<T>): Function {
  return async (request: Request, response: Response, next: NextFunction) => {
    request.validator = new ValidatorService(request);
    
    const validationRequest = singleton(cls);
    const validationError = request.validator.validate(validationRequest);
    
    if (validationError) {
      return response.status(422).json({
        message: 'Request contains invalid data',
        error: validationError?.details ?? null,
      });
    }
    
    next();
  };
};

export default validationMiddleware;