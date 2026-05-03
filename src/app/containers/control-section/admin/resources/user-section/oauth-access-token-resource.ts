import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import OauthAccessToken from "../../../../user-section/authentication/models/oauth-access-token.js";

export const CreateOauthAccessTokenResource: ResourceFunction<typeof OauthAccessToken> = () => ({
  resource: OauthAccessToken,
  options: {
    actions: baseActions,
    navigation: navigations.userSectionNavigation as NavigationType,
  },
});