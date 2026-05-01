import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import userMiddleware from '../../../../../user-section/user/middlewares/user-middleware.js';
import validationMiddleware from '../../../../../../ship/middlewares/validation-middleware.js';
import { amlLimiter } from '../../../../../../ship/limiters/aml-limiter.js';
import ListReviewRequest from '../requests/list-review-request.js';
import ListReviewController from '../controllers/list-review-controller.js';

let router: Router = express.Router();

router.get('/review', [
  ...userMiddleware,
  validationMiddleware(ListReviewRequest)
], amlLimiter, async (request: Request, response: Response) => {
  await ListReviewController.run(request, response);
});

export default router;