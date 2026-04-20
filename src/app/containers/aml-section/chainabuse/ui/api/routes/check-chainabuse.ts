import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import userMiddleware from '../../../../../user-section/user/middlewares/user-middleware.js';
import validationMiddleware from '../../../../../../ship/middlewares/validation-middleware.js';
import CheckChainabuseRequest from '../requests/check-chainabuse-request.js';
import CheckChainabuseController from '../controllers/check-chainabuse-controller.js';
import { amlLimiter } from '../../../../../../ship/limiters/aml-limiter.js';

let router: Router = express.Router();

router.get('/chainabuse', [
  ...userMiddleware,
  validationMiddleware(CheckChainabuseRequest)
], amlLimiter, async (request: Request, response: Response) => {
  await CheckChainabuseController.run(request, response);
});

export default router;