import DefaultUsersSeeder from '../../containers/user-section/user/data/seeders/default-users-seeder.js';
import DefaultRolesSeeder from '../../containers/user-section/authorization/data/seeders/default-roles-seeder.js';
import DefaultExchangerSeeder from '../../containers/exchanger-section/exchanger/data/seeders/default-exchanger-seeder.js';

export default class SeedersKernel {
  public static seeders: Array<any> = [
    DefaultRolesSeeder,
    DefaultUsersSeeder,
    DefaultExchangerSeeder,
  ];
};
