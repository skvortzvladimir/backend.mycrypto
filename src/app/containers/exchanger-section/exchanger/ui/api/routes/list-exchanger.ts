import express, {type Response, Router} from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import validationMiddleware from '../../../../../../ship/middlewares/validation-middleware.js';
import ListExchangerRequest from '../requests/list-exchanger-request.js';
import ListExchangerController from '../controllers/list-exchanger-controller.js';

let router: Router = express.Router();

router.get('/exchangers', [
  validationMiddleware(ListExchangerRequest)
], async (request: Request, response: Response) => {
  await ListExchangerController.run(request, response);
});

export default router;