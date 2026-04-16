import {bcryptHash} from '../../../../../ship/helpers/helpers.js';
import getUserRepository from '../repositories/user-repository.js';
import Seeder from '../../../../../ship/parents/seeders/seeder.js';
import AssignRolesToUserTask from '../../../authorization/tasks/assign-roles-to-user-task.js';
import getConfirmationCodeRepository from '../../../authorization/data/repositories/user-confirmation-repository.js';
import appConfig from '../../../../../../configs/app-config.js';

export default class DefaultUsersSeeder extends Seeder {
  public static async seed(): Promise<void> {
    const userRepository = await getUserRepository();
    const repositoryConfirmationCode = await getConfirmationCodeRepository();
    const count = await userRepository.count();
    
    if (count === 0) {
      const password = await bcryptHash(appConfig.superAdminPassword);
      
      const user = userRepository.create({
        email: appConfig.superAdminEmail,
        username: 'Super Admin',
        password: password,
      });
      
      const resultUser = await userRepository.save(user);
      
      const confirmationCode = await repositoryConfirmationCode.create({
        user_id: resultUser.id,
        code: 1111,
        is_confirmed: true,
      });

      await repositoryConfirmationCode.save(confirmationCode);
      
      await AssignRolesToUserTask.run(user, ['admin']);
    }
  };
};