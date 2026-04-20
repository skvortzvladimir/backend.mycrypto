import express, {type Request, type Response, Router} from 'express';
import OauthTokenController from '../controllers/oauth-token-controller.js';

let router: Router = express.Router();

router.post('/oauth/token', async (request: Request, response: Response) => {
  await OauthTokenController.run(request, response);
});

export default router;