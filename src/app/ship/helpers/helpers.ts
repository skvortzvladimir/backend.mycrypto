import bcrypt from 'bcrypt';
import hashConfig from '../../../configs/hash-config.js';
import type PortoBaseParent from '../parents/porto-base-parent.js';
import type PortoBaseParentInterface from '../contracts/porto-base-parent-interface.js';
import Singleton from '../support/singleton.js';
import path from 'node:path';
import fs from 'node:fs/promises';

export function asyncSleep(seconds: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, seconds * 1000));
}

export function abort(statusCode?: number, message: string = ''): never {
  const error: any = new Error(message ?? 'Not Found');
  error.status = statusCode ?? 404;
  throw error;
}

export async function bcryptHash(data: string): Promise<string> {
  return bcrypt.hash(data, hashConfig.saltRounds);
}

export async function bcryptCheck(data: string, hash: string): Promise<boolean> {
  return bcrypt.compare(data, hash);
}

export function exists(data: any): boolean {
  return data !== null && data !== undefined;
}

export function jsonTraceback(error: any): string[] | null {
  const trace: any = error.stack || null;
  let jsonTraceback = null;

  if (trace) {
    jsonTraceback = trace.split('\n') as string[];
    jsonTraceback = jsonTraceback.map(line => line.trim());
  }

  return jsonTraceback;
}

export function applyMixins(derivedCtor: any, baseCtors: any[]) {
  baseCtors.forEach(baseCtor => {
    Object.getOwnPropertyNames(baseCtor.prototype).forEach(name => {
      derivedCtor.prototype[name] = baseCtor.prototype[name];
    });
  });
}

export function singleton<T extends PortoBaseParent>(cls: PortoBaseParentInterface<T>): T {
  return Singleton.instance(cls as any) as T;
}

export async function writeEnvValue(key: string, value: string): Promise<void> {
  const envPath = path.resolve(process.cwd(), '.env');

  let envContent = '';
  try {
    envContent = await fs.readFile(envPath, 'utf-8');
  } catch {
    envContent = '';
  }

  const escapedValue = value.replace(/\n/g, '\\n');
  const line = `${ key }=${ escapedValue }`;
  const regex = new RegExp(`^${ key }=.*$`, 'm');

  if (regex.test(envContent)) {
    envContent = envContent.replace(regex, line);
  } else {
    if (envContent.length > 0 && !envContent.endsWith('\n')) {
      envContent += '\n';
    }

    envContent += line + '\n';
  }

  await fs.writeFile(envPath, envContent, 'utf-8');

  console.log(`${ key } .env обновлен`);
}

export function roundWithPrecision(value: any, precision: any) {
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}

export function arrayFromString(input: string): Array<string | number> {
  if (!input) {
    return [];
  }

  let str = input.trim();

  if (str === '' || str === '[]') {
    return [];
  }

  if (str.startsWith('[') && str.endsWith(']')) {
    str = str.slice(1, -1);
  }

  return str
  .split(',')
  .map(s => s.trim())
  .filter(s => s !== '')
  .map(v => {
    const converted = parseInt(v);

    if (isNaN(converted)) {
        return v;
    }

    return converted;
  });
}

export function hasKey(key: string, object: Object): boolean {
  return key in object;
}