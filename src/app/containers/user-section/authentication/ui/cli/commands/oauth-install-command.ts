import getOauthClientRepository from '../../../data/repositories/oauth-client-repository.js';
import Command from '../../../../../../ship/parents/commands/command.js';
import { writeEnvValue } from '../../../../../../ship/helpers/helpers.js';

class OauthInstallCommand extends Command {
  public static run(): void
  {
    this.install()
    .then(() => {
      console.log('success');
      process.exit(0);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
  }
  
  private static async install(): Promise<void> {
    const repository = await getOauthClientRepository();
    const client = await repository.installClient();

    await writeEnvValue('CLIENT_ID', String(client.id));
    await writeEnvValue('CLIENT_SECRET', String(client.secret));
    
    console.log('Успешно сгенерирован oauth-клиент');
  }
}

OauthInstallCommand.run();