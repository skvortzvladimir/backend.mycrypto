import Task from '../../../../ship/parents/tasks/task.js';
import getRoleRepository from '../data/repositories/role-repository.js';

export default class CreateRoleTask extends Task {
  public static async run(
    name: string,
    displayName: string,
    description: string
  ): Promise<void> {
    const repository = await getRoleRepository();
    
    const role = repository.create({
      name: name,
      display_name: displayName,
      description: description,
    });
    
    await repository.save(role);
  }
};