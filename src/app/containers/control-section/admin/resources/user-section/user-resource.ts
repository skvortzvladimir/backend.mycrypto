import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import { User } from "../../../../user-section/user/models/user.js";

export const CreateUserResource: ResourceFunction<typeof User> = () => ({
  resource: User,
  options: {
    actions: baseActions,
    navigation: navigations.userSectionNavigation as NavigationType,
  },
});