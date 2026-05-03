import type { Repository } from "typeorm";
import Action from "../../../../ship/parents/actions/action.js";
import getReviewRepository from "../data/repositories/review-repository.js";
import type { Review } from "../models/review.js";
import type { Exchanger } from "../../exchanger/models/exchanger.js";
import getExchangerRepository from "../../exchanger/data/repositories/exchanger-repository.js";
import { abort } from "../../../../ship/helpers/helpers.js";
import { HttpStatuses } from "../../../../ship/enums/http-statuses.js";
import { ReviewStatusEnum } from "../enums/review-status-enum.js";

export default class ListReviewAction extends Action {
  public static async run(
    exchangerName: string,
    status?: ReviewStatusEnum,
  ): Promise<Array<Review>> {
    const repositoryExchanger: Repository<Exchanger> = await getExchangerRepository();
    const repositoryReview: Repository<Review> = await getReviewRepository();

    const exchanger = await repositoryExchanger.findOneBy({
      name: exchangerName,
    });

    if (!exchanger) {
      abort(HttpStatuses.NOT_FOUND);
    }

    let reviews!: Array<Review>;
    switch (status) {
      case ReviewStatusEnum.POSITIVE:
        reviews = await repositoryReview.find({
          where: {
            exchanger_id: exchanger.id,
            status: ReviewStatusEnum.POSITIVE,
          },
          relations: {
            user: true,
          },
        });
        break;
      case ReviewStatusEnum.NEGATIVE:
        reviews = await repositoryReview.find({
          where: {
            exchanger_id: exchanger.id,
            status: ReviewStatusEnum.NEGATIVE,
          },
          relations: {
            user: true,
          },
        });
        break;
      default:
        reviews = await repositoryReview.find({
          where: {
            exchanger_id: exchanger.id,
          },
          relations: {
            user: true,
          },
        });
    }

    return reviews;
  }
};