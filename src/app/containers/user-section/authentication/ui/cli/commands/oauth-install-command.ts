import getOauthClientRepository from '../../../data/repositories/oauth-client-repository.js';
import Command from '../../../../../../ship/parents/commands/command.js';

class OauthInstallCommand extends Command {
  public static run(): void
  {
    this.install()
    .then(() => {
      console.log('success');
      process.exit(0);
    });
  }
  
  private static async install(): Promise<void>
  {
    const repository = await getOauthClientRepository();
    const client = await repository.installClient();
    
    console.log('Успешно сгенерирован oauth-клиент:');
    console.log(`client_id: ${client.id}`);
    console.log(`client_secret: ${client.secret}`);
  }
}

OauthInstallCommand.run();