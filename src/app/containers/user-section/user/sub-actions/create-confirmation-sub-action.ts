import { Repository } from 'typeorm';
import { UserConfirmation } from '../../authorization/models/UserConfirmation.js';
import getUserConfirmationRepository from '../../authorization/data/repositories/user-confirmation-repository.js';
import { User } from '../models/user.js';
import SubAction from '../../../../ship/parents/sub-actions/sub-action.js';

export default class CreateConfirmationSubAction extends SubAction {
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