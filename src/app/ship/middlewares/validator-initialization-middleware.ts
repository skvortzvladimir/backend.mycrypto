import type { NextFunction, Response } from 'express';
import type Request from '../contracts/request.js';
import PlugValidatorService from '../services/plug-validator-service.js';

const validatorInitializationMiddleware: any = (request: Request, response: Response, next: NextFunction): void => {
  request.validator = new PlugValidatorService();
  next();
};

export default validatorInitializationMiddleware;
