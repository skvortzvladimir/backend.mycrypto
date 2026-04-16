import {randomBytes} from 'node:crypto';

export function randomHex(size: number): string {
  return randomBytes(Math.ceil(size / 2)).toString('hex').slice(0, size);
}