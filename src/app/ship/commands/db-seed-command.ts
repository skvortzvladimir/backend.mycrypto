import SeedersKernel from '../kernels/seeders-kernel.js';
import Command from '../parents/commands/command.js';

class DBSeedCommand extends Command {
  static run() {
    this.seed()
    .then(() => {
      console.log('success');
      process.exit(0);
    });
  }
  
  private static async seed(): Promise<void>
  {
    const seeders = SeedersKernel.seeders;
    
    for (const seeder of seeders) {
      await seeder.seed();
    }
  }
}

DBSeedCommand.run();