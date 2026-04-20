import RegisterUserController from '../controllers/register-user-controller.js';
import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';

let router: Router = express.Router();

router.post('/users/register', async (request: Request, response: Response) => {
  await RegisterUserController.run(request, response);
});

export default router;