import getRoleRepository from '../repositories/role-repository.js';
import CreateRoleTask from '../../tasks/create-role-task.js';
import Seeder from '../../../../../ship/parents/seeders/seeder.js';

export default class DefaultRolesSeeder extends Seeder {
  public static async seed(): Promise<void> {
    const repository = await getRoleRepository();
    const count = await repository.count();
    
    if (count === 0) {
      await CreateRoleTask.run('admin', 'Администратор', 'Роль с высшими привилегиями');
      await CreateRoleTask.run('user', 'Юзер', 'Юзер с обычными привилегиями');
    }
  };
};