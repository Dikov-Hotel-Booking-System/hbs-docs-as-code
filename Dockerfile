FROM node:24-bookworm-slim AS docs-build
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates git \
    && rm -rf /var/lib/apt/lists/*

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install --global "$(node -p 'require("./package.json").packageManager')"
RUN --mount=type=cache,id=hbs-docs-pnpm,target=/root/.local/share/pnpm/store,sharing=locked \
    pnpm install --frozen-lockfile --config.package-import-method=copy

COPY docusaurus.config.mjs projects.mjs sidebars.mjs ./
COPY scripts/ scripts/
COPY src/ src/

ARG HBS_DOCS_BUILD_ID=local
RUN pnpm build

FROM nginxinc/nginx-unprivileged:stable-alpine AS web
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080

FROM web AS ci
COPY build/ /usr/share/nginx/html/

FROM web AS local
COPY --from=docs-build /app/build/ /usr/share/nginx/html/
