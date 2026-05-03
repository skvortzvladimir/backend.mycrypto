import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import { UserConfirmation } from "../../../../user-section/authorization/models/UserConfirmation.js";

export const CreateUserConfirmationResource: ResourceFunction<typeof UserConfirmation> = () => ({
  resource: UserConfirmation,
  options: {
    actions: baseActions,
    navigation: navigations.userSectionNavigation as NavigationType,
  },
});