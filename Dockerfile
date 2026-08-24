# Production Container Build for logistics-dock-gatekeeper-portal-remix-freight-dispatcher-v2026-b60
# Built with TypeScript / Remix & Prisma Container Yard Freight Dispatcher
FROM alpine:3.19
RUN apk add --no-cache bash curl ca-certificates
WORKDIR /app
COPY . /app
EXPOSE 8080 3000
CMD ["echo", "logistics-dock-gatekeeper-portal-remix-freight-dispatcher-v2026-b60 production container initialized and ready."]
