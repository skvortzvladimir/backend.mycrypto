import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import UserTransformer from '../transformers/user-transformer.js';
import {HttpStatuses} from '../../../../../../ship/enums/http-statuses.js';
import getUsersRolesRepository from '../../../../authorization/data/repositories/users-roles-repository.js';
import { Repository } from 'typeorm';
import { UsersRoles } from '../../../../authorization/models/UsersRoles.js';

export default class FindUserController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<Response> {
    const user: any = request.user;
    
    const repositoryUsersRoles: Repository<UsersRoles> = await getUsersRolesRepository();
    
    const usersRoles = await repositoryUsersRoles.findBy({
      user_id: user?.id,
    });
    
    for (const userRole of usersRoles) {
      const index = user.roles.findIndex((role: any) => role.id === userRole.role_id);
      
      user.roles[index].finally_at = userRole.finally_at;
    }
    
    const result = this.transform(user, new UserTransformer());
    
    return response.status(HttpStatuses.OK).json(result);
  }
};