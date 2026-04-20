import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import FindUserController from '../controllers/find-user-controller.js';
import userMiddleware from '../../../middlewares/user-middleware.js';

let router: Router = express.Router();

router.get('/users', [
  ...userMiddleware,
], async (request: Request, response: Response) => {
  await FindUserController.run(request, response);
});

export default router;