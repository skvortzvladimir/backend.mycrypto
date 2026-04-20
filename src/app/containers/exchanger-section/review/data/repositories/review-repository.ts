import DB from '../../../../../ship/support/db.js';
import BaseRepository from '../../../../../ship/parents/repositories/base-repository.js';
import { Review } from '../../models/review.js';

export default async function getReviewRepository(): Promise<any> {
  const repository = await DB.repository(Review);
  
  return repository.extend({
    
    ...BaseRepository.defaults(repository),
    
  });
};