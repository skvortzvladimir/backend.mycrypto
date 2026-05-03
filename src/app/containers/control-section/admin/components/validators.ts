import type { ActionRequest } from 'adminjs';
import DB from '../../../../ship/support/db.js';

export const baseFormPreHook = async (
  request: any,
  context: any
): Promise<ActionRequest> => {
  if (request.method !== 'post') {
    return request;
  }
  
  const model = context.resource.model;
  const ds = await DB.connectionQuery();
  const metadata = ds.getMetadata(model);
  
  const columns = metadata.columns.map(col => ({
    propertyName: col.propertyName,
    databaseName: col.databaseName,
    type: col.type,
    isNullable: col.isNullable,
    isPrimary: col.isPrimary,
  }));
  
  let newPayload: any = {};
  
  for (const column of columns) {
    const propertyName = column.propertyName;
    newPayload[propertyName] = request.payload[propertyName];
  }
  
  request.payload = newPayload;
  
  return request;
};