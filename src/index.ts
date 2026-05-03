import express, {type Express} from 'express';
import appConfig from './configs/app-config.js';
import cookieParser from 'cookie-parser';
import validatorInitializationMiddleware from './app/ship/middlewares/validator-initialization-middleware.js';
import Router from './app/ship/support/router.js';
import adminConfig from './configs/admin-config.js';
import { Admin } from './app/ship/support/admin.js';
import cors from 'cors';

let app: Express = express();
const host: string = appConfig.host;
const port: number = appConfig.port;

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(validatorInitializationMiddleware);
app.use(cors({
  credentials: true,
}));
app.set('trust proxy', 1);

app = Router.boot(app);

app = await Admin.boot(app);
const adminRootPath: string = adminConfig.adminRootPath;

app.listen(port, host, () => {
  console.log(`[server]: Server is running at http://${ host }:${ port }`);
  console.log(`[admin]: Admin started on http://${ host }:${ port }${ adminRootPath }`);
});