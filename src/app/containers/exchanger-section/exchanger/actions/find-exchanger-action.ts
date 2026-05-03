import type { Repository } from "typeorm";
import Action from "../../../../ship/parents/actions/action.js";
import type { Exchanger } from "../models/exchanger.js";
import getExchangerRepository from "../data/repositories/exchanger-repository.js";
import { abort } from "../../../../ship/helpers/helpers.js";
import { HttpStatuses } from "../../../../ship/enums/http-statuses.js";

export default class FindExchangerAction extends Action {
  public static async run(
    name: string,
  ): Promise<Exchanger> {
    const repositoryExchanger: Repository<Exchanger> = await getExchangerRepository();

    const exchanger = await repositoryExchanger.findOneBy({
      name,
    });

    if (!exchanger) {
      abort(HttpStatuses.NOT_FOUND);
    }

    return exchanger;
  }
};