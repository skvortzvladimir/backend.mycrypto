import express, {type Response, Router} from 'express';
import ConfirmationUserController from '../controllers/confirmation-user-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import authMiddleware from '../../../../authentication/middlewares/auth-middleware.js';
import { authLimiter } from '../../../../../../ship/limiters/auth-limiter.js';

let router: Router = express.Router();

router.post('/users/confirmation', [
  authMiddleware,
], authLimiter, async (request: Request, response: Response) => {
  await ConfirmationUserController.run(request, response);
});

export default router;