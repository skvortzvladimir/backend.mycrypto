import type { Router } from "express";
import confirmationUser from "../../containers/user-section/user/ui/api/routes/confirmation-user.js";
import createConfirmationUser from "../../containers/user-section/user/ui/api/routes/create-confirmation-user.js";
import findUser from "../../containers/user-section/user/ui/api/routes/find-user.js";
import loginUser from "../../containers/user-section/user/ui/api/routes/login-user.js";
import registerUser from "../../containers/user-section/user/ui/api/routes/register-user.js";
import checkChainabuse from "../../containers/aml-section/chainabuse/ui/api/routes/check-chainabuse.js";
import listReview from "../../containers/exchanger-section/review/ui/api/routes/list-review.js";
import createReview from "../../containers/exchanger-section/review/ui/api/routes/create-review.js";
import listExchanger from "../../containers/exchanger-section/exchanger/ui/api/routes/list-exchanger.js";
import findExchanger from "../../containers/exchanger-section/exchanger/ui/api/routes/find-exchanger.js";

export default class RouteKernel
{
  public static routes: Array<Router> = [
    confirmationUser,
    createConfirmationUser,
    findUser,
    loginUser,
    registerUser,

    checkChainabuse,

    listReview,
    createReview,

    listExchanger,
    findExchanger,
  ];
};