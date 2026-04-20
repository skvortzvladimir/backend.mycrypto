import type { SupportedChainChainabuse } from "../types/supported-chain-chainabuse.js";

export type ChainabuseCheckCryptoAddressParametersDto = {
  address: string;
  chain: SupportedChainChainabuse;
  checked?: boolean;
  trusted?: boolean;
  perPage?: number;
};