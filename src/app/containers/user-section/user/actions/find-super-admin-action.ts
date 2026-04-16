import Action from '../../../../ship/parents/actions/action.js';
import getUserRepository from '../data/repositories/user-repository.js';
import {Repository} from 'typeorm';
import {User} from '../models/user.js';
import appConfig from '../../../../../configs/app-config.js';

export default class FindSuperAdminAction extends Action {
  public static async run(): Promise<null | User> {
    const userRepository: Repository<User> = await getUserRepository();
    
    return await userRepository.findOneBy({
      email: appConfig.superAdminEmail,
    });
  }
};