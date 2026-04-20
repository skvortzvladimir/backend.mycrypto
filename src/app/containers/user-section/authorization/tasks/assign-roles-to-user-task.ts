import Task from '../../../../ship/parents/tasks/task.js';
import getRoleRepository from '../data/repositories/role-repository.js';
import {User} from '../../user/models/user.js';
import getUserRepository from '../../user/data/repositories/user-repository.js';
import getUsersRolesRepository from '../data/repositories/users-roles-repository.js';
import { Repository } from 'typeorm';
import { UsersRoles } from '../models/UsersRoles.js';
import { abort } from '../../../../ship/helpers/helpers.js';
import { HttpStatuses } from '../../../../ship/enums/http-statuses.js';

export default class AssignRolesToUserTask extends Task {
  public static async run(user: User, roleNames: string[], createdAt?: string, finallyAt?: string): Promise<void> {
    const roleRepository = await getRoleRepository();
    const userRepository = await getUserRepository();
    
    const roles = await roleRepository.findWhereIn('name', roleNames);
    
    user.roles = roles;
    
    const result = await userRepository.save(user);
    
    if (createdAt && finallyAt) {
      const repositoryUsersRoles: Repository<UsersRoles> = await getUsersRolesRepository();
      
      const usersRoles = await repositoryUsersRoles.findOneBy({
        user_id: result.id,
        role_id: roles.id,
      });
      
      if (!usersRoles) {
        abort(HttpStatuses.INTERNAL_SERVER_ERROR);
      }
      
      usersRoles.created_at = createdAt;
      usersRoles.finally_at = finallyAt;
      
      await repositoryUsersRoles.save(usersRoles);
    }
  }
};