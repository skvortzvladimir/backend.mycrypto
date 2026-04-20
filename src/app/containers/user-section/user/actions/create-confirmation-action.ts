import Action from '../../../../ship/parents/actions/action.js';
import CreateConfirmationSubAction from '../sub-actions/create-confirmation-sub-action.js';
import {User} from '../models/user.js';

export default class CreateConfirmationAction extends Action {
  public static async run(
    user: User,
  ): Promise<void> {
    const userConfirmation = await CreateConfirmationSubAction.run(user);
    
    // await SendConfirmationMailSubAction.run(user.email, userConfirmation.code);
  }
};