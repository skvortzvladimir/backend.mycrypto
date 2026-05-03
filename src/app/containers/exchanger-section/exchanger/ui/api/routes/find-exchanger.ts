import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import validationMiddleware from '../../../../../../ship/middlewares/validation-middleware.js';
import FindExchangerRequest from '../requests/find-exchanger-request.js';
import FindExchangerController from '../controllers/find-exchanger-controller.js';

let router: Router = express.Router();

router.get('/exchangers/:name', [
  validationMiddleware(FindExchangerRequest)
], async (request: Request, response: Response) => {
  await FindExchangerController.run(request, response);
});

export default router;