import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import userMiddleware from '../../../../../user-section/user/middlewares/user-middleware.js';
import validationMiddleware from '../../../../../../ship/middlewares/validation-middleware.js';
import { amlLimiter } from '../../../../../../ship/limiters/aml-limiter.js';
import ListExchangerRequest from '../requests/list-exchanger-request.js';
import ListExchangerController from '../controllers/list-exchanger-controller.js';

let router: Router = express.Router();

router.get('/exchanger', [
  ...userMiddleware,
  validationMiddleware(ListExchangerRequest)
], amlLimiter, async (request: Request, response: Response) => {
  await ListExchangerController.run(request, response);
});

export default router;