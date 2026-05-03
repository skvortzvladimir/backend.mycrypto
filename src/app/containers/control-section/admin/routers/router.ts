import AdminJSExpress from '@adminjs/express';
import AdminJS from 'adminjs';
import { AuthUsers } from '../constants/authUsers.js';
import { RedisStore } from 'connect-redis';
import { createClient } from 'redis';
import appConfig from '../../../../../configs/app-config.js';
import getUserRepository from '../../../user-section/user/data/repositories/user-repository.js';
import { bcryptCheck } from '../../../../ship/helpers/helpers.js';
import redisConfig from '../../../../../configs/redis-config.js';
import type { User } from '../../../user-section/user/models/user.js';

const authenticate = async (email: string, password: string) => {
  const repositoryUser = await getUserRepository();
  
  const user: User | null = await repositoryUser.findOneByWithPassword({
    id: 1,
  });
  
  if (user && await bcryptCheck(password, user.password)) {
    const userData = AuthUsers.find((authUser) => email === authUser.email);
    
    return { ...userData, ...user };
  }
  
  return null;
};

export const authenticatedRouter = async (adminJS: AdminJS) => {
  const redisClient = createClient({
    url: `redis://${ redisConfig.host }:${ redisConfig.port }`,
  });
  await redisClient.connect();
  
  const redisStore = new RedisStore({ client: redisClient });
  
  return AdminJSExpress.buildAuthenticatedRouter(
    adminJS,
    {
      authenticate,
      cookieName: 'adminjs',
      cookiePassword: appConfig.sessionSecret,
    },
    null,
    {
      store: redisStore,
      resave: true,
      saveUninitialized: true,
      secret: appConfig.sessionSecret,
      cookie: {
        httpOnly: false,
        secure: false,
      },
      name: 'adminjs',
    },
  );
};