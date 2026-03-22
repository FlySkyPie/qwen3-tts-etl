import fs from 'node:fs';
import path from 'node:path';
import Papa from 'papaparse';
import type { RowItem } from './interfaces/raw-item';

const listPath = path.resolve(__dirname,'..','data/invalidated.tsv');
const file = fs.createReadStream(listPath);


Papa.parse(file, {
  header: true,
    worker: true,
    step: async (results) =>{
  const row = results.data as RowItem;
  console.log(results)
  console.log("Row:", results.data);
}
});

// Papa.parse(file, config);
    
// const csv = Papa.unparse(data[, config]);