import { Repository } from 'typeorm';
import Action from '../../../../ship/parents/actions/action.js';
import { UserConfirmation } from '../models/UserConfirmation.js';
import getUserConfirmationRepository from '../data/repositories/user-confirmation-repository.js';
import { HttpStatuses } from '../../../../ship/enums/http-statuses.js';
import { abort } from '../../../../ship/helpers/helpers.js';
import { User } from '../../user/models/user.js';

export default class UserConfirmationStrictlyAction extends Action {
  public static async run(
    user: User,
    code: number
  ): Promise<void> {
    const repositoryUserConfirmation: Repository<UserConfirmation> = await getUserConfirmationRepository();

    const userConfirmation = await repositoryUserConfirmation.findOneBy({
      user_id: user.id,
      code: code as number,
    });
    
    if (!userConfirmation) {
      abort(HttpStatuses.BAD_REQUEST);
    }

    const confirmations = await repositoryUserConfirmation.findBy({
      user_id: user.id,
    });
    
    confirmations.map((value: UserConfirmation) => value.is_confirmed = true);
    
    await repositoryUserConfirmation.save(confirmations);
  }
};