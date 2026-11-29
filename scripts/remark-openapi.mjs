import { readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { load } from 'js-yaml';

const httpMethods = new Set(['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace', 'query']);

export function selectOperation(spec, operationId) {
  const matches = [];
  for (const [path, pathItem] of Object.entries(spec?.paths ?? {})) {
    for (const [method, operation] of Object.entries(pathItem)) {
      if (httpMethods.has(method) && operation?.operationId === operationId) {
        matches.push({ path, pathItem, method, operation });
      }
    }
  }
  if (matches.length !== 1) {
    throw new Error(`Ожидалась одна операция OpenAPI с идентификатором ${operationId}, найдено ${matches.length}`);
  }

  const [{ path, pathItem, method, operation }] = matches;
  const selectedPath = Object.fromEntries(
    Object.entries(pathItem).filter(([key]) => !httpMethods.has(key)),
  );
  selectedPath[method] = operation;

  const { openapi, info, servers, security, components } = spec;
  return { openapi, info, servers, security, components, paths: { [path]: selectedPath } };
}

export default function remarkOpenApi({ generatedDir }) {
  const specs = new Map();
  return (tree, file) => {
    const [repository] = relative(generatedDir, file.path).split(sep);
    const visit = (node) => {
      if (node.type === 'code' && node.lang === 'openapi') {
        const operationId = node.value.trim();
        try {
          if (!specs.has(repository)) {
            const source = readFileSync(join(generatedDir, repository, 'docs', 'openapi.yaml'), 'utf8');
            specs.set(repository, load(source));
          }
          node.value = JSON.stringify(selectOperation(specs.get(repository), operationId));
        } catch (error) {
          throw new Error(`${file.path}: не удалось встроить ${operationId} из docs/openapi.yaml`, { cause: error });
        }
      }
      node.children?.forEach(visit);
    };

    visit(tree);
  };
}
