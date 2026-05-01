import type { Repository } from "typeorm";
import Action from "../../../../ship/parents/actions/action.js";
import type { User } from "../../../user-section/user/models/user.js";
import getReviewRepository from "../data/repositories/review-repository.js";
import type { ReviewStatusEnum } from "../enums/review-status-enum.js";
import type { Review } from "../models/review.js";

export default class CreateReviewAction extends Action {
  public static async run(
    user: User,
    description: string,
    status: ReviewStatusEnum,
  ): Promise<void> {
    const repositoryReview: Repository<Review> = await getReviewRepository();

    const review: Review = await repositoryReview.create({
      user_id: user.id,
      description,
      status,
    });

    await repositoryReview.save(review);
  }
};