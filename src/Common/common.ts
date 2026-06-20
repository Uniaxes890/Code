import { getPool } from "./db";

export async function executeStoredProcedure(
  procedureName: string,
  params?: { name: string; type: any; value?: any; output?: boolean }[],
  returnAll = false
): Promise<any> {
  try {
    const pool = await getPool();
    const request = pool.request();

    if (params) {
      params.forEach((param) => {
        if (param.output) {
          request.output(param.name, param.type);
        } else {
          request.input(param.name, param.type, param.value);
        }
      });
    }

    const result = await request.execute(procedureName);

    return returnAll ? result.recordsets : result.recordset;

  } catch (error) {
    console.error(`Error executing stored procedure ${procedureName}`, error);
    throw error;
  }
}


