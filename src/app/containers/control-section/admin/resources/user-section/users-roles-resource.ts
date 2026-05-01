import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import { UsersRoles } from "../../../../user-section/authorization/models/UsersRoles.js";

export const CreateUsersRolesResource: ResourceFunction<typeof UsersRoles> = () => ({
  resource: UsersRoles,
  options: {
    actions: baseActions,
    navigation: navigations.userSectionNavigation as NavigationType,
  },
});