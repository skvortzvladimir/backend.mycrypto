import DB from '../../../../../ship/support/db.js';
import BaseRepository from '../../../../../ship/parents/repositories/base-repository.js';
import { Exchanger } from '../../models/exchanger.js';

export default async function getExchangerRepository(): Promise<any> {
  const repository = await DB.repository(Exchanger);
  
  return repository.extend({
    
    ...BaseRepository.defaults(repository),
    
  });
};