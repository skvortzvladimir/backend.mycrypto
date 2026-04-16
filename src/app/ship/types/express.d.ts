import IValidatorService from '../contracts/validator-service-interface.js';
import {User} from '../../containers/user-section/user/models/user.js';

declare global {
  namespace Express {
    interface Request {
      validator: IValidatorService;
      user?: User;
    }
  }
}

export {};