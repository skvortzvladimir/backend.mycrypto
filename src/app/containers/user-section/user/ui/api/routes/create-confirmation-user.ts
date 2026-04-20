import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import authMiddleware from '../../../../authentication/middlewares/auth-middleware.js';
import CreateConfirmationUserController from '../controllers/create-confirmation-user-controller.js';
import { confirmationLimiter } from '../../../../../../ship/limiters/confirmation-limiter.js';

let router: Router = express.Router();

router.post('/users/create/confirmation', [
  authMiddleware,
], confirmationLimiter, async (request: Request, response: Response) => {
  await CreateConfirmationUserController.run(request, response);
});

export default router;