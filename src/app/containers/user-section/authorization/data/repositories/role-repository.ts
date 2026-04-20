import DB from '../../../../../ship/support/db.js';
import {Role} from '../../models/Role.js';
import BaseRepository from '../../../../../ship/parents/repositories/base-repository.js';

export default async function getRoleRepository(): Promise<any> {
  const repository = await DB.repository(Role);
  
  return repository.extend({
    
    ...BaseRepository.defaults(repository),
    
  });
  
};