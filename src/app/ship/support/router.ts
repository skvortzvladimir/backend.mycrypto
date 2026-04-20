import appConfig from '../../../configs/app-config.js';
import type { Express } from 'express';
import RouteKernel from '../kernels/route-kernel.js';

export default class Router {
  private static API_PREFIX: string = appConfig.apiPrefix;

  public static boot(app: Express): Express {
    const routes = RouteKernel.routes;

    for (const route of routes) {
      app.use(this.API_PREFIX, route);
    }

    return app;
  }
}