import DB from '../../../../../ship/support/db.js';
import BaseRepository from '../../../../../ship/parents/repositories/base-repository.js';
import { Exchanger } from '../../models/exchanger.js';
import { faker } from '@faker-js/faker';

export default async function getExchangerRepository(): Promise<any> {
  const repository = await DB.repository(Exchanger);
  
  return repository.extend({
    
    ...BaseRepository.defaults(repository),

    async generateExchanger(length: number): Promise<Array<Exchanger>> {
      return Array.from({ length }, () => (repository.create({
        name: faker.person.fullName(),
        description: faker.lorem.paragraph(),
        you_pay_in_rub: faker.number.int(),
        you_receive_in_usdt: faker.number.int(),
        min_limit: faker.number.int(),
        max_limit: faker.number.int(),
        is_monitoring: faker.datatype.boolean(),
      })));
    },
    
  });
};