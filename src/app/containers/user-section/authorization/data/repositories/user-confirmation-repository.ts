import DB from '../../../../../ship/support/db.js';
import BaseRepository from '../../../../../ship/parents/repositories/base-repository.js';
import { UserConfirmation } from '../../models/UserConfirmation.js';

export default async function getUserConfirmationRepository(): Promise<any> {
  const repository = await DB.repository(UserConfirmation);
  
  return repository.extend({
    
    ...BaseRepository.defaults(repository),
    
  });
  
};