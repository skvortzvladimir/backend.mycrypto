import type { Repository } from "typeorm";
import Action from "../../../../ship/parents/actions/action.js";
import getReviewRepository from "../data/repositories/review-repository.js";
import type { Review } from "../models/review.js";

export default class ListReviewAction extends Action {
  public static async run(
    exchangerId: number,
  ): Promise<Array<Review>> {
    const repositoryReview: Repository<Review> = await getReviewRepository();

    const reviews: Array<Review> = await repositoryReview.find({
      where: {
        exchanger_id: exchangerId,
      },
      relations: {
        user: true,
      },
    });

    return reviews;
  }
};