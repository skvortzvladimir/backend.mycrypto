import DB from '../../../../../ship/support/db.js';
import {User} from '../../models/user.js';
import BaseRepository from '../../../../../ship/parents/repositories/base-repository.js';

export default async function getUserRepository(): Promise<any> {
  const repository = await DB.repository(User);
  
  return repository.extend({
    
    ...BaseRepository.defaults(repository),
    
    async findById(id: number): Promise<User[]> {
      return await this.findOne({
        where: {id: id},
        relations: {
          roles: true,
          digiseller_account: true,
          ggsell_account: true,
          yandex_market_account: true,
        },
      });
    },
    
    async findOneByWithPassword(params: Record<string, any>): Promise<User[]> {
      return await this.findOne({
        where: params,
        select: {
          id: true,
          email: true,
          username: true,
          password: true,
        },
        relations: {
          roles: true,
          digiseller_account: true,
          ggsell_account: true,
          yandex_market_account: true,
        }
      });
    }
    
  });
};