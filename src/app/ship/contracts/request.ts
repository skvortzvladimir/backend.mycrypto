import type { Request as ParentRequest } from 'express';
import type ValidatorServiceInterface from './validator-service-interface.js';

export default interface Request extends ParentRequest {
  validator: ValidatorServiceInterface;
  user?: User;
}