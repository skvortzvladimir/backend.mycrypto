import type { Repository } from "typeorm";
import Action from "../../../../ship/parents/actions/action.js";
import { ExchangerTypesEnum } from "../enums/exchanger-types-enum.js";
import type { Exchanger } from "../models/exchanger.js";
import getExchangerRepository from "../data/repositories/exchanger-repository.js";

export default class ListExchangerAction extends Action {
  public static async run(
    type: ExchangerTypesEnum,
  ): Promise<Array<Exchanger>> {
    const repositoryExchanger: Repository<Exchanger> = await getExchangerRepository();

    const exchangers: Array<Exchanger> = await repositoryExchanger.findBy({
      is_monitoring: type === ExchangerTypesEnum.MONITORING ? true : false,
    });

    return exchangers;
  }
};