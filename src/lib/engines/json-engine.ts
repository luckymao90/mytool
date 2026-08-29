import yaml from 'js-yaml';
import xml2js from 'xml2js';

export function formatJSON(input: string, indent = 2): { success: boolean; result: string; error?: string } {
  try {
    const parsed = JSON.parse(input);
    return { success: true, result: JSON.stringify(parsed, null, indent) };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || '无效的 JSON 格式' };
  }
}

export function minifyJSON(input: string): { success: boolean; result: string; error?: string } {
  try {
    const parsed = JSON.parse(input);
    return { success: true, result: JSON.stringify(parsed) };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || '无效的 JSON 格式' };
  }
}

export function escapeJSON(input: string): string {
  return JSON.stringify(input).slice(1, -1);
}

export function unescapeJSON(input: string): string {
  try {
    return JSON.parse(`"${input.replace(/"/g, '\\"')}"`);
  } catch {
    return input.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
}

export function jsonToYaml(input: string): { success: boolean; result: string; error?: string } {
  try {
    const parsed = JSON.parse(input);
    return { success: true, result: yaml.dump(parsed, { indent: 2 }) };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'JSON 转换为 YAML 失败' };
  }
}

export function yamlToJson(input: string): { success: boolean; result: string; error?: string } {
  try {
    const parsed = yaml.load(input);
    return { success: true, result: JSON.stringify(parsed, null, 2) };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'YAML 转换为 JSON 失败' };
  }
}

export async function jsonToXml(input: string): Promise<{ success: boolean; result: string; error?: string }> {
  try {
    const parsed = JSON.parse(input);
    const builder = new xml2js.Builder({ rootName: 'root' });
    const xml = builder.buildObject(parsed);
    return { success: true, result: xml };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'JSON 转换为 XML 失败' };
  }
}

export async function xmlToJson(input: string): Promise<{ success: boolean; result: string; error?: string }> {
  try {
    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(input);
    return { success: true, result: JSON.stringify(result, null, 2) };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'XML 转换为 JSON 失败' };
  }
}

export function jsonToGetParams(input: string): { success: boolean; result: string; error?: string } {
  try {
    const parsed = JSON.parse(input);
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(parsed)) {
      params.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
    }
    return { success: true, result: params.toString() };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || '解析 JSON 失败' };
  }
}

export function getParamsToJson(input: string): { success: boolean; result: string; error?: string } {
  try {
    const trimmed = input.startsWith('?') ? input.slice(1) : input;
    const params = new URLSearchParams(trimmed);
    const obj: Record<string, any> = {};
    params.forEach((value, key) => {
      try {
        obj[key] = JSON.parse(value);
      } catch {
        obj[key] = value;
      }
    });
    return { success: true, result: JSON.stringify(obj, null, 2) };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || '解析 URL 参数失败' };
  }
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuotes) {
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') {
        inQuotes = false;
      } else {
        cur += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
}

export function csvToJson(input: string): { success: boolean; result: string; error?: string } {
  try {
    const lines = input.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').filter((l) => l.length > 0);
    if (lines.length === 0) return { success: true, result: '[]' };
    const headers = parseCsvLine(lines[0]).map((h) => h.trim());
    const rows = lines.slice(1).map((line) => {
      const values = parseCsvLine(line);
      const obj: Record<string, string> = {};
      headers.forEach((h, i) => {
        obj[h] = values[i] ?? '';
      });
      return obj;
    });
    return { success: true, result: JSON.stringify(rows, null, 2) };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'CSV 解析失败' };
  }
}

export function jsonToCsv(input: string): { success: boolean; result: string; error?: string } {
  try {
    const parsed = JSON.parse(input);
    const rows: Record<string, unknown>[] = Array.isArray(parsed) ? parsed : [parsed];
    if (rows.length === 0) return { success: true, result: '' };
    const headers = Array.from(new Set(rows.flatMap((r) => (r && typeof r === 'object' ? Object.keys(r) : []))));
    const escapeCell = (value: unknown) => {
      const s = value == null ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value);
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [
      headers.join(','),
      ...rows.map((row) => headers.map((h) => escapeCell(row?.[h])).join(',')),
    ];
    return { success: true, result: lines.join('\n') };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'JSON 转 CSV 失败' };
  }
}

// JSON to Go Struct Generator
export function jsonToGo(jsonStr: string, typeName = 'AutoGenerated'): { success: boolean; result: string; error?: string } {
  try {
    const data = JSON.parse(jsonStr);
    const structs: string[] = [];

    function toPascalCase(str: string): string {
      return str.replace(/(^|[_-])([a-z])/g, (_, __, c) => c.toUpperCase());
    }

    function parseType(val: any, fieldName: string): string {
      if (val === null) return 'interface{}';
      if (typeof val === 'string') return 'string';
      if (typeof val === 'number') return Number.isInteger(val) ? 'int' : 'float64';
      if (typeof val === 'boolean') return 'bool';
      if (Array.isArray(val)) {
        if (val.length === 0) return '[]interface{}';
        return `[]${parseType(val[0], fieldName + 'Item')}`;
      }
      if (typeof val === 'object') {
        const subTypeName = toPascalCase(fieldName);
        generateStruct(val, subTypeName);
        return subTypeName;
      }
      return 'interface{}';
    }

    function generateStruct(obj: Record<string, any>, name: string) {
      const fields = Object.entries(obj).map(([key, value]) => {
        const fieldName = toPascalCase(key);
        const type = parseType(value, key);
        return `\t${fieldName} ${type} \`json:"${key}"\``;
      });
      structs.push(`type ${name} struct {\n${fields.join('\n')}\n}`);
    }

    if (Array.isArray(data)) {
      if (data.length > 0 && typeof data[0] === 'object') {
        generateStruct(data[0], typeName);
      } else {
        return { success: true, result: `type ${typeName} []${parseType(data[0], 'Item')}` };
      }
    } else if (typeof data === 'object' && data !== null) {
      generateStruct(data, typeName);
    } else {
      return { success: false, result: '', error: '根节点必须是 Object 或 Array' };
    }

    return { success: true, result: structs.reverse().join('\n\n') };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'JSON 转 Go 结构体失败' };
  }
}

// JSON to Java Bean Generator
export function jsonToJava(jsonStr: string, className = 'Root'): { success: boolean; result: string; error?: string } {
  try {
    const data = JSON.parse(jsonStr);
    const classes: string[] = [];

    function toCamelCase(str: string): string {
      return str.replace(/[_-]([a-z])/g, (_, c) => c.toUpperCase());
    }

    function toPascalCase(str: string): string {
      const c = toCamelCase(str);
      return c.charAt(0).toUpperCase() + c.slice(1);
    }

    function parseType(val: any, fieldName: string): string {
      if (val === null) return 'Object';
      if (typeof val === 'string') return 'String';
      if (typeof val === 'number') return Number.isInteger(val) ? 'Integer' : 'Double';
      if (typeof val === 'boolean') return 'Boolean';
      if (Array.isArray(val)) {
        if (val.length === 0) return 'List<Object>';
        return `List<${parseType(val[0], fieldName + 'Item')}>`;
      }
      if (typeof val === 'object') {
        const subClassName = toPascalCase(fieldName);
        generateClass(val, subClassName);
        return subClassName;
      }
      return 'Object';
    }

    function generateClass(obj: Record<string, any>, name: string) {
      const fields = Object.entries(obj).map(([key, value]) => {
        const propName = toCamelCase(key);
        const type = parseType(value, key);
        return `    private ${type} ${propName};`;
      });

      const gettersSetters = Object.entries(obj).map(([key, value]) => {
        const propName = toCamelCase(key);
        const pascal = toPascalCase(key);
        const type = parseType(value, key);
        return `    public ${type} get${pascal}() {\n        return ${propName};\n    }\n\n    public void set${pascal}(${type} ${propName}) {\n        this.${propName} = ${propName};\n    }`;
      });

      classes.push(`public class ${name} {\n${fields.join('\n')}\n\n${gettersSetters.join('\n\n')}\n}`);
    }

    if (Array.isArray(data)) {
      if (data.length > 0 && typeof data[0] === 'object') {
        generateClass(data[0], className);
      }
    } else if (typeof data === 'object' && data !== null) {
      generateClass(data, className);
    }

    return { success: true, result: `import java.util.List;\n\n` + classes.reverse().join('\n\n') };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'JSON 转 Java 实体类失败' };
  }
}

// JSON to C# Model Generator
export function jsonToCSharp(jsonStr: string, className = 'Root'): { success: boolean; result: string; error?: string } {
  try {
    const data = JSON.parse(jsonStr);
    const classes: string[] = [];

    function toPascalCase(str: string): string {
      return str.replace(/(^|[_-])([a-z])/g, (_, __, c) => c.toUpperCase());
    }

    function parseType(val: any, fieldName: string): string {
      if (val === null) return 'object';
      if (typeof val === 'string') return 'string';
      if (typeof val === 'number') return Number.isInteger(val) ? 'int' : 'double';
      if (typeof val === 'boolean') return 'bool';
      if (Array.isArray(val)) {
        if (val.length === 0) return 'List<object>';
        return `List<${parseType(val[0], fieldName + 'Item')}>`;
      }
      if (typeof val === 'object') {
        const subClassName = toPascalCase(fieldName);
        generateClass(val, subClassName);
        return subClassName;
      }
      return 'object';
    }

    function generateClass(obj: Record<string, any>, name: string) {
      const properties = Object.entries(obj).map(([key, value]) => {
        const propName = toPascalCase(key);
        const type = parseType(value, key);
        return `    [JsonPropertyName("${key}")]\n    public ${type} ${propName} { get; set; }`;
      });
      classes.push(`public class ${name}\n{\n${properties.join('\n\n')}\n}`);
    }

    if (typeof data === 'object' && data !== null) {
      generateClass(Array.isArray(data) ? data[0] : data, className);
    }

    return { success: true, result: `using System.Collections.Generic;\nusing System.Text.Json.Serialization;\n\n` + classes.reverse().join('\n\n') };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'JSON 转 C# 实体类失败' };
  }
}

// SQL DDL to Java Entity
export function sqlToJava(sql: string, className = 'Entity'): { success: boolean; result: string; error?: string } {
  try {
    const lines = sql.split('\n');
    const fields: string[] = [];

    for (const line of lines) {
      const match = line.trim().match(/`?([a-zA-Z0-9_]+)`?\s+([a-zA-Z]+)(\([0-9,]+\))?/i);
      if (match) {
        const colName = match[1];
        const sqlType = match[2].toUpperCase();
        if (['CREATE', 'TABLE', 'PRIMARY', 'KEY', 'CONSTRAINT', 'UNIQUE', 'INDEX'].includes(colName.toUpperCase())) {
          continue;
        }

        let javaType = 'String';
        if (['INT', 'TINYINT', 'SMALLINT', 'MEDIUMINT'].includes(sqlType)) javaType = 'Integer';
        else if (['BIGINT'].includes(sqlType)) javaType = 'Long';
        else if (['FLOAT', 'DOUBLE', 'DECIMAL', 'NUMERIC'].includes(sqlType)) javaType = 'BigDecimal';
        else if (['DATE', 'DATETIME', 'TIMESTAMP'].includes(sqlType)) javaType = 'Date';
        else if (['BIT', 'BOOLEAN'].includes(sqlType)) javaType = 'Boolean';

        const camelName = colName.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
        fields.push(`    /** ${colName} */\n    private ${javaType} ${camelName};`);
      }
    }

    const code = `import java.io.Serializable;\nimport java.util.Date;\nimport java.math.BigDecimal;\n\npublic class ${className} implements Serializable {\n    private static final long serialVersionUID = 1L;\n\n${fields.join('\n\n')}\n}`;
    return { success: true, result: code };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'SQL 转 Java 失败' };
  }
}
