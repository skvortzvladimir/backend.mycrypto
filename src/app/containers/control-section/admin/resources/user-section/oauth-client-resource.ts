import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import OauthClient from "../../../../user-section/authentication/models/oauth-client.js";

export const CreateOauthClientResource: ResourceFunction<typeof OauthClient> = () => ({
  resource: OauthClient,
  options: {
    actions: baseActions,
    navigation: navigations.userSectionNavigation as NavigationType,
  },
});