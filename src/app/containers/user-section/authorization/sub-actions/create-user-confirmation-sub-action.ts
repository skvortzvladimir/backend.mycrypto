import { Repository } from 'typeorm';
import { UserConfirmation } from '../models/UserConfirmation.js';
import getUserConfirmationRepository from '../data/repositories/user-confirmation-repository.js';
import { User } from '../../user/models/user.js';
import SubAction from '../../../../ship/parents/sub-actions/sub-action.js';

export default class CreateUserConfirmationSubAction extends SubAction {
  public static async run(
    user: User
  ): Promise<UserConfirmation> {
    const repositoryUserConfirmation: Repository<UserConfirmation> = await getUserConfirmationRepository();
    
    const randomCode: number = Math.floor(Math.random() * 9000 + 1000);
    
    const userConfirmation = await repositoryUserConfirmation.create({
      user_id: user.id,
      code: randomCode,
    });
    
    return await repositoryUserConfirmation.save(userConfirmation);
  }
};