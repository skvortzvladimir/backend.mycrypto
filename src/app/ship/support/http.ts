import type { HashMap } from '../contracts/hash-map.js';
import Log from './log.js';

export default class Http {
  public static async textGet(url: string, queryParameters?: HashMap): Promise<string> {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'text/plain',
    };
    
    return await this.get(url, queryParameters, headers);
  }
  
  public static async textPost(url: string, body: HashMap): Promise<string> {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'text/plain',
    };
    
    return await this.post(url, body, headers);
  }
  
  public static async jsonGet(url: string, queryParameters?: HashMap): Promise<any> {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    
    const response = await this.get(url, queryParameters, headers);
    
    try {
      return JSON.parse(response);
    } catch (error) {
      console.log(response);
      throw error;
    }
  }
  
  public static async jsonPost(url: string, body: HashMap): Promise<any> {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    
    const response = await this.post(url, body, headers);
    
    try {
      return JSON.parse(response);
    } catch (error) {
      console.log(response);
      throw error;
    }
  }
  
  public static async jsonGetApiKey(url: string, apiKey: string, queryParameters?: HashMap): Promise<any> {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Api-Key': apiKey,
    };
    
    const response = await this.get(url, queryParameters, headers);
    
    try {
      return JSON.parse(response);
    } catch (error) {
      console.log(response);
      throw error;
    }
  }
  
  public static async jsonPostApiKey(url: string, apiKey: string, body: HashMap): Promise<any> {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Api-Key': apiKey,
    };
    
    const response = await this.post(url, body, headers);
    
    try {
      return JSON.parse(response);
    } catch (error) {
      console.log(response);
      throw error;
    }
  }
  
  public static async jsonPutApiKey(url: string, apiKey: string, body: HashMap): Promise<any> {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Api-Key': apiKey,
    };
    
    const response = await this.put(url, body, headers);
    
    try {
      return JSON.parse(response);
    } catch (error) {
      console.log(response);
      throw error;
    }
  }
  
  public static async get(url: string, queryParameters?: HashMap, headers?: HashMap): Promise<string> {
    let query = null;
    if (queryParameters) {
      query = this.queryString(queryParameters);
    }
    
    const uri = null === query ? url : `${url}${query}`;
    
    let parameters: HashMap = {
      method: 'GET',
    };
    
    if (headers) {
      parameters.headers = headers;
    }
    
    return await this.fetch(uri, parameters);
  }
  
  public static async post(url: string, body: HashMap, headers?: HashMap): Promise<string> {
    let parameters: HashMap = {
      method: 'POST',
      body: this.jsonRequestBody(body),
    };
    
    if (headers) {
      parameters.headers = headers;
    }
    
    return await this.fetch(url, parameters);
  }
  
  public static async put(url: string, body: HashMap, headers?: HashMap): Promise<string> {
    let parameters: HashMap = {
      method: 'PUT',
      body: this.jsonRequestBody(body),
    };
    
    if (headers) {
      parameters.headers = headers;
    }
    
    return await this.fetch(url, parameters);
  }
  
  public static async fetch(url: string, parameters: HashMap): Promise<string> {
    let response = null;
    let exception = null;
    let responseData = null;
    
    try {
      response = await fetch(url, parameters as RequestInit);
    } catch (e) {
      exception = e;
    }
    
    if (response) {
      const responseText = await response.text();
      
      if (responseText.length >= 10_000) {
        responseData = 'Purged by Http@fetch, size is more than 10 symbols';
      } else {
        responseData = responseText;
      }
      
      Log.info(`[Http fetch] ${url}`, {
        parameters: parameters,
        response: responseData,
        exception: exception,
      });
      
      return responseText;
    }
    
    if (exception) {
      throw exception;
    }
    
    Log.error(`[Http fetch] ${url}`, {
      parameters: parameters,
      response: responseData,
      exception: exception,
    });
    
    throw new Error('Не удалось получить HTTP-ответ');
  }
  
  public static queryString(parameters: HashMap): string {
    const prepared = this.prepareUrlSearchParameters(parameters);
    const query = new URLSearchParams(prepared);
    return `?${query.toString()}`;
  }
  
  public static jsonRequestBody(parameters: HashMap): string {
    return JSON.stringify(parameters);
  }
  
  public static formRequestBody(parameters: HashMap): FormData {
    const prepared = this.prepareUrlSearchParameters(parameters);
    const form = new FormData();
    
    for (const [key, value] of Object.entries(prepared as { [s: string]: string; } | ArrayLike<string>)) {
      form.append(key, value);
    }
    
    return form;
  }
  
  public static prepareUrlSearchParameters(parameters: HashMap): string | string[][] | Record<string, string> | URLSearchParams | undefined {
    let prepared: string | string[][] | Record<string, string> | URLSearchParams | undefined = {};
    
    for (let [key, value] of Object.entries(parameters)) {
      if (value === null || value === undefined) {
        continue;
      }
      
      if (typeof value === 'number') {
        value = value.toString();
      } else if (typeof value === 'boolean') {
        value = value ? '1' : '0';
      }
      
      prepared[key] = value;
    }
    
    return prepared;
  }
};