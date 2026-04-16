import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import LoginUserController from '../controllers/login-user-controller.js';

let router: Router = express.Router();

router.post('/users/login', async (request: Request, response: Response) => {
  await LoginUserController.run(request, response);
});

export default router;