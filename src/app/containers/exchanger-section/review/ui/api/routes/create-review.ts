import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import userMiddleware from '../../../../../user-section/user/middlewares/user-middleware.js';
import validationMiddleware from '../../../../../../ship/middlewares/validation-middleware.js';
import CreateReviewRequest from '../requests/create-review-request.js';
import CreateReviewController from '../controllers/create-review-controller.js';
import { reviewLimiter } from '../../../../../../ship/limiters/review-limiter.js';

let router: Router = express.Router();

router.post('/reviews', [
  ...userMiddleware,
  validationMiddleware(CreateReviewRequest)
], reviewLimiter, async (request: Request, response: Response) => {
  await CreateReviewController.run(request, response);
});

export default router;