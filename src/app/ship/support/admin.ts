import AdminJS from 'adminjs';
import type { Express, Response } from 'express';
import DB from './db.js';
import type Request from '../../ship/contracts/request.js';
import { generateAdminJSConfig } from '../../containers/control-section/admin/configs/index.js';
import appConfig from '../../../configs/app-config.js';
import { authenticatedRouter } from '../../containers/control-section/admin/routers/router.js';

export class Admin {
  public static async boot(app: Express): Promise<Express> {
    await DB.connectionQuery();
    
    const config = generateAdminJSConfig();
    const adminJS = new AdminJS(config);
    
    if (appConfig.env === 'production') {
      await adminJS.initialize();
    } else {
      adminJS.watch();
    }
    
    const adminRouter = await authenticatedRouter(adminJS);
    
    app.use(adminJS.options.rootPath, adminRouter);
    
    app.get('/', (request: Request, response: Response) => {
      response.redirect(adminJS.options.rootPath);
    });
    
    return app;
  }
}