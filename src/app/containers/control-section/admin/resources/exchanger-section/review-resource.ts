import { navigations } from "../../constants/navigations.js";
import type { NavigationType } from '../../constants/navigations.js';
import type { ResourceFunction } from "../../types/index.js";
import {baseActions} from '../../components/actions.js';
import  { Review } from "../../../../exchanger-section/review/models/review.js";

export const CreateReviewResource: ResourceFunction<typeof Review> = () => ({
  resource: Review,
  options: {
    actions: baseActions,
    navigation: navigations.exchangerSectionNavigation as NavigationType,
  },
});