import { User } from '../models/user.js';
import getUserRepository from '../data/repositories/user-repository.js';
import { abort } from '../../../../ship/helpers/helpers.js';
import { HttpStatuses } from '../../../../ship/enums/http-statuses.js';
import SubAction from '../../../../ship/parents/sub-actions/sub-action.js';

export default class GetUserByEmailSubAction extends SubAction {
  public static async run(
    email: string
  ): Promise<User> {
    const repositoryUser = await getUserRepository();
    
    const user = await repositoryUser.findOneByWithPassword({
      email: email as string,
    });
    
    if (!user) {
      abort(HttpStatuses.NO_CONTENT);
    }
    
    return user;
  }
};