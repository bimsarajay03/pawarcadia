# Tech stack

The target stack for pawArcadia end-to-end. Only the **Mobile** row is built today — everything
else is the plan for when backend work starts (tracked in [`PROGRESS.md`](PROGRESS.md)).

## Mobile — built

React Native with Expo, in TypeScript, using Expo Router for file-based navigation. Expo's dev
client / config plugins cover native needs (camera, push, background location later) without
ejecting. Paired with a lightweight context-based store for now; TanStack Query is the plan for
real server state once a backend exists — it fits the API calls naturally and handles
caching/retries.

## Backend services — planned

Node.js + TypeScript on **NestJS**. Each service (Auth, Pet Profile, Booking, Payments, Wellness,
Social, Media, Notification) becomes its own NestJS app sharing folder structure, dependency
injection, and testing setup. NestJS has first-class microservice transports (RabbitMQ, gRPC)
built in, so event-bus wiring isn't bolted on. Fastify is the fallback if less framework magic is
wanted, but NestJS scales better across a growing number of services with a small team.

## API Gateway — planned

**Traefik** in front of everything — routing, TLS, load balancing, auto-discovers services when
containerized. JWT validation lives as shared middleware in each NestJS service (signature-checked
locally, not a synchronous call back to Auth on every request) — keeps Auth from becoming a
bottleneck or single point of failure.

## Databases — planned

**PostgreSQL** for every service. For the MVP, one Postgres instance with a separate schema per
service (Auth, Booking, Payments, etc.) rather than seven separate database servers — keeps the
logical separation from the architecture diagram without the ops overhead, and any schema can
split out to its own instance the moment it needs to scale independently. **Prisma** as the ORM —
TypeScript-native, matches the team's skillset, migrations built in. Drizzle is the alternative
worth knowing if less abstraction / more raw SQL control is wanted later.

## Event bus — planned

**RabbitMQ**. Matches the publish/consume pattern in the architecture diagram, has a solid Node
client, and is far simpler to self-host and reason about than Kafka at MVP scale. Move to Kafka
later only if event volume/durability needs actually demand it.

## Object storage — planned

**Cloudflare R2** (S3-compatible API, no egress fees) or S3 + CloudFront if already on AWS, for pet
photos/videos.

## Payments — planned

**Stripe**. Even with a "control" priority, rolling custom card handling means PCI compliance
scope not worth taking on. Stripe's Node SDK plugs straight into the Payments service.

## Notifications — planned

**FCM** for push (covers iOS and Android through one integration) and **Postmark or SES** for
transactional email.

## Deployment — planned

Docker every service from day one. For the MVP, deploy on a managed container platform — ECS
Fargate or Cloud Run — rather than standing up Kubernetes immediately. Because everything's
already containerized, moving to EKS/GKE later is a deployment config change, not a rewrite.

## Monorepo — planned

**Turborepo** (or Nx) holding all NestJS services + this React Native app + a shared types
package. Highest-leverage call for a JS/TS shop building both sides — Pet, Booking, and Payment
DTOs get defined once and imported by both backend and mobile, so the two never drift out of sync.
This repo will likely move under that monorepo root once backend work starts.

## Observability — planned

OpenTelemetry instrumentation in every service, feeding a self-hosted Grafana stack (Loki +
Prometheus + Tempo) or Grafana Cloud's free tier. Worth setting up before launch, not after — with
several services talking to each other, debugging without tracing gets painful fast.
