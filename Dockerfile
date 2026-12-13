# The site is a static vite build: dist/ is the same for every platform. Build it once,
# natively on the build machine; under QEMU (arm64 on the amd64 runner) even
# `npm install -g pnpm` ran past the workflow's 60-minute timeout.
FROM --platform=$BUILDPLATFORM node:22-alpine AS builder

WORKDIR /app

# pnpm version from package.json (packageManager)
RUN npm install -g pnpm@10.6.2

COPY pnpm-lock.yaml package.json ./
# The pi-ui design package is vendored as a local path: it must be in place before pnpm install.
COPY vendor/pi-ui ./vendor/pi-ui
RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

# ---------- runner: serves dist/ on 4173 ----------
FROM node:22-alpine

WORKDIR /app

RUN npm install -g serve@14.2.8

COPY --from=builder /app/dist ./dist

EXPOSE 4173

CMD ["serve", "-s", "dist", "-l", "4173"]
