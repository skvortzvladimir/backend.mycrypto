import DefaultUsersSeeder from '../../containers/user-section/user/data/seeders/default-users-seeder.js';
import DefaultRolesSeeder from '../../containers/user-section/authorization/data/seeders/default-roles-seeder.js';

export default class SeedersKernel {
  public static seeders: Array<any> = [
    DefaultRolesSeeder,
    DefaultUsersSeeder,
  ];
};
