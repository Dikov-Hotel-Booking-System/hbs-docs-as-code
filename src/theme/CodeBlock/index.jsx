import React, { lazy, Suspense } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import CodeBlock from '@theme-original/CodeBlock';
import 'swagger-ui-react/swagger-ui.css';
import styles from './styles.module.css';

const SwaggerUI = lazy(() => import('swagger-ui-react'));

export default function CodeBlockWithOpenApi(props) {
  const isOpenApi = props.language === 'openapi'
    || props.className?.split(/\s+/).includes('language-openapi');
  if (!isOpenApi) {
    return <CodeBlock {...props} />;
  }

  const spec = JSON.parse(props.children);
  const [path] = Object.keys(spec.paths);
  const [method] = Object.entries(spec.paths[path]).find(([, operation]) => operation?.operationId);
  const fallback = <code>{method.toUpperCase()} {path}</code>;

  return (
    <div className={styles.operation}>
      <BrowserOnly fallback={fallback}>
        {() => (
          <Suspense fallback={fallback}>
            <SwaggerUI
              spec={spec}
              docExpansion="full"
              defaultModelRendering="example"
              defaultModelsExpandDepth={-1}
              showCommonExtensions
              supportedSubmitMethods={[]}
            />
          </Suspense>
        )}
      </BrowserOnly>
    </div>
  );
}
