import type { Repository } from "typeorm";
import Action from "../../../../ship/parents/actions/action.js";
import type { User } from "../../../user-section/user/models/user.js";
import getReviewRepository from "../data/repositories/review-repository.js";
import type { ReviewStatusEnum } from "../enums/review-status-enum.js";
import type { Review } from "../models/review.js";
import type { Exchanger } from "../../exchanger/models/exchanger.js";
import getExchangerRepository from "../../exchanger/data/repositories/exchanger-repository.js";
import { abort } from "../../../../ship/helpers/helpers.js";
import { HttpStatuses } from "../../../../ship/enums/http-statuses.js";

export default class CreateReviewAction extends Action {
  public static async run(
    user: User,
    exchangerName: string,
    description: string,
    status: ReviewStatusEnum,
  ): Promise<void> {
    const repositoryExchanger: Repository<Exchanger> = await getExchangerRepository();
    const repositoryReview: Repository<Review> = await getReviewRepository();

    const exchanger = await repositoryExchanger.findOneBy({
      name: exchangerName,
    });

    if (!exchanger) {
      abort(HttpStatuses.NOT_FOUND);
    }

    const review: Review = await repositoryReview.create({
      user_id: user.id,
      exchanger_id: exchanger.id,
      description,
      status,
    });

    await repositoryReview.save(review);
  }
};