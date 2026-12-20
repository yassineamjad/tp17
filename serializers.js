import protobuf from 'protobufjs';
import xml from 'xml-js';
import { fileURLToPath } from 'node:url';

const schema = await protobuf.load(fileURLToPath(new URL('./employee.proto', import.meta.url)));
const Employees = schema.lookupType('lab.Employees');
const utf8 = value => Buffer.from(value, 'utf8');

export const codecs = [
  {
    name: 'JSON', file: 'data.json',
    encode: data => utf8(JSON.stringify(data)),
    decode: bytes => JSON.parse(bytes.toString('utf8')),
  },
  {
    name: 'XML', file: 'data.xml',
    encode: ({ employees }) => utf8(xml.js2xml({
      employees: {
        employee: employees.map(({ id, name, department, age }) => ({
          id: { _text: id }, name: { _text: name },
          department: { _text: department }, age: { _text: age },
        })),
      },
    }, { compact: true })),
    decode: bytes => {
      const data = xml.xml2js(bytes.toString('utf8'), { compact: true }).employees;
      const employees = Array.isArray(data.employee) ? data.employee : [data.employee].filter(Boolean);
      return {
        employees: employees.map(row => ({
          id: Number(row.id._text),
          name: row.name._text,
          department: row.department._text,
          age: Number(row.age._text),
        })),
      };
    },
  },
  {
    name: 'Protobuf', file: 'data.proto',
    encode: data => Buffer.from(Employees.encode(data).finish()),
    decode: bytes => Employees.toObject(Employees.decode(bytes), { arrays: true }),
  },
];

export function fixture(count) {
  return {
    employees: Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      name: `${['Salma', 'Youssef', 'Inès'][i % 3]} ${i + 1}`,
      department: ['RH', 'R&D', 'Comptabilité'][i % 3],
      age: 24 + i % 24,
    })),
  };
}
