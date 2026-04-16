import getUserRepository from '../data/repositories/user-repository.js';
import { bcryptHash } from '../../../../ship/helpers/helpers.js';
import SubAction from '../../../../ship/parents/sub-actions/sub-action.js';

export default class CreateUserSubAction extends SubAction {
  public static async run(
    email: string,
    username: string,
    password: string
  ): Promise<any> {
    const repositoryUser = await getUserRepository();
    
    const cryptPassword = await bcryptHash(password);
    
    const user = await repositoryUser.create({
      email: email,
      username: username,
      password: cryptPassword,
    });
    
    return await repositoryUser.save(user);
  }
};