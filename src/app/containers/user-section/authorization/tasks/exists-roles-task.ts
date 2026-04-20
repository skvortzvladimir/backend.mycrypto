import Task from '../../../../ship/parents/tasks/task.js';
import { User } from '../../user/models/user.js';

export default class ExistsRolesTask extends Task {
  public static async run(
    user: User,
    roleNames: string[]
  ): Promise<boolean> {
    let isExists: boolean = false;
    for (const name of roleNames) {
      if (user.hasRole(name)) {
        isExists = true;
      }
    }
    
    return isExists;
  }
};