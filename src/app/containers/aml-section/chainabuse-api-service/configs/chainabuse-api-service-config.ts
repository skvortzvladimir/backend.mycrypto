import dotenv from 'dotenv';

dotenv.config();

type ChainabuseApiServiceConfig = {
  apiUrl: string,
  apiKey: string,
};

const chainabuseApiServiceConfig: ChainabuseApiServiceConfig = {
  apiUrl: 'https://api.chainabuse.com/v0',
  apiKey: process.env.AML_CHAINABUSE_API_KEY as string,
};

export default chainabuseApiServiceConfig;