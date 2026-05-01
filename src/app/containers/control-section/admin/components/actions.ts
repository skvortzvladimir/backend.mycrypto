import {baseFormPreHook} from './validators.js';

export const baseActions = {
  new: {
    before: [baseFormPreHook],
  },
  edit: {
    before: [baseFormPreHook],
  },
};
