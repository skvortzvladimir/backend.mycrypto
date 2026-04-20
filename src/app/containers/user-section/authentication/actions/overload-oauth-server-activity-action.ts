import { HttpStatuses } from '../../../../ship/enums/http-statuses.js';
import Action from '../../../../ship/parents/actions/action.js';
import {OauthErrorMessagesEnum} from '../enums/oauth-error-messages-enum.js';

export default class OverloadOauthServerActivityAction extends Action {
public static async run(activity: CallableFunction): Promise<any> {
  try {
    return await activity();
  } catch (e: any) {
    switch (e.message) {
      case OauthErrorMessagesEnum.INCORRECT_USER_CREDENTIALS:
        e.status = HttpStatuses.BAD_REQUEST;
        break;

      case OauthErrorMessagesEnum.UNAUTHORIZED:
        e.status = HttpStatuses.UNAUTHORIZED;
        break;

      case OauthErrorMessagesEnum.WRONG_CLIENT_ID_OR_SECRET:
        e.status = HttpStatuses.UNAUTHORIZED;
        break;

      default:
        e.status = HttpStatuses.UNAUTHORIZED;
        break;
    }

    throw e;
  }
}
};
