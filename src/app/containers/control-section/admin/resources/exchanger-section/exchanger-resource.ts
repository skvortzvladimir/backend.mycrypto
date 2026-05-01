import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import { Exchanger } from "../../../../exchanger-section/exchanger/models/exchanger.js";

export const CreateExchangerResource: ResourceFunction<typeof Exchanger> = () => ({
  resource: Exchanger,
  options: {
    actions: baseActions,
    navigation: navigations.exchangerSectionNavigation as NavigationType,
  },
});