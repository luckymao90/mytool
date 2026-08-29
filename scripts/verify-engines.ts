import { rmbToCapital, nativeToUnicode } from '../src/lib/engines/text-engine';
import { jsonToCsv, csvToJson, jsonToXml } from '../src/lib/engines/json-engine';

const cases: Array<[string, string]> = [
  ['1234567.89', '壹佰贰拾叁万肆仟伍佰陆拾柒元捌角玖分'],
  ['0.89', '零元捌角玖分'],
  ['0', '零元整'],
  ['0.5', '零元伍角'],
  ['100', '壹佰元整'],
];

let failed = 0;
for (const [input, expected] of cases) {
  const actual = rmbToCapital(input);
  const ok = actual === expected;
  console.log(ok ? 'OK ' : 'FAIL', input, '=>', actual, ok ? '' : `(expected ${expected})`);
  if (!ok) failed++;
}

async function extra() {
  const csv = jsonToCsv(JSON.stringify([{ name: 'Alice', city: 'Beijing, CN' }]));
  console.log('csv', csv.result);
  const json = csvToJson('name,age\nAda,1');
  console.log('json', json.result);
  const xml = await jsonToXml(JSON.stringify({ name: 'Ada' }));
  console.log('xml', xml.result);
  console.log('unicode', nativeToUnicode('咖啡'));
}

extra().then(() => process.exit(failed ? 1 : 0));
