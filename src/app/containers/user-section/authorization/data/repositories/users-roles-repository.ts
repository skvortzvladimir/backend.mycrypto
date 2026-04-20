import DB from '../../../../../ship/support/db.js';
import BaseRepository from '../../../../../ship/parents/repositories/base-repository.js';
import { UsersRoles } from '../../models/UsersRoles.js';

export default async function getUsersRolesRepository(): Promise<any> {
  const repository = await DB.repository(UsersRoles);
  
  return repository.extend({
    
    ...BaseRepository.defaults(repository),
    
  });
  
};