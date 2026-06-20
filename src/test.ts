import * as sql from 'mssql';
import { executeStoredProcedure } from './Common/common';

async function findTotalCount(email: string, role: string) {
  const emailParam = role === 'admin' ? null : email;

  try {
    const result = await executeStoredProcedure('sp_totalcount', [
      {
        name: 'RequesterEmail',
        type: sql.NVarChar(100),
        value: emailParam,
      },
    ]);

    return result;
  } catch (err) {
    throw err;
  }
}
