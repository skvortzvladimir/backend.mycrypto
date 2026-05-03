import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import { Role } from "../../../../user-section/authorization/models/Role.js";

export const CreateRoleResource: ResourceFunction<typeof Role> = () => ({
  resource: Role,
  options: {
    actions: baseActions,
    navigation: navigations.userSectionNavigation as NavigationType,
  },
});