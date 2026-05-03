import Seeder from '../../../../../ship/parents/seeders/seeder.js';
import getExchangerRepository from '../repositories/exchanger-repository.js';

export default class DefaultExchangerSeeder extends Seeder {
  public static async seed(): Promise<void> {
    const repositoryExchanger = await getExchangerRepository();

    const exchangers = await repositoryExchanger.generateExchanger(100);

    await repositoryExchanger.save(exchangers);
  };
};