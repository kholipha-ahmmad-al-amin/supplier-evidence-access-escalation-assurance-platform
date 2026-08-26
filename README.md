# Supplier Evidence Access Escalation Assurance Platform

## The Problem

Supplier evidence concerns sometimes require escalation beyond routine operational handling. Without clear review, impact verification, response validation, authority approval, and closure records, an escalation lacks a defensible accountability trail.

## The Solution

This service manages an escalation from review through impact verification, response validation, authorization, and closure recording. It uses separate roles, explicit state invariants, request-correlated audit events, structured errors, and atomic JSON persistence.

## Live Demo and Tech Stack

Run `http://localhost:65013/health` after startup. The service uses Node.js 22, Express 5, atomic JSON persistence, Vitest, Supertest, and GitHub Actions.

## Local Setup and Run Instructions

```bash
npm install
npm run check
npm test
npm start
```

The default server port is `65013`. Lifecycle requests require `x-actor-id` and `x-actor-role` headers. The service binds to `0.0.0.0` for controlled LAN use.

## System Documentation

Detailed operating controls are documented in [docs/architecture.md](docs/architecture.md).

### System Architecture Diagram
```mermaid
flowchart LR
  O[Evidence owner] --> A[Express API]
  R[Escalation reviewer] --> A
  I[Impact verifier] --> A
  V[Response validator] --> A
  U[Escalation authority] --> A
  A --> D[Escalation domain]
  D --> J[Atomic JSON store]
```

### Entity-Relationship Diagram
```mermaid
erDiagram
  ESCALATION ||--o{ AUDIT_EVENT : records
  ESCALATION { string id string escalationReference string escalationLevel string status }
  AUDIT_EVENT { string type string actorId string requestId string occurredAt }
```

### Data Flow Diagram
```mermaid
flowchart LR
  S[Submit escalation] --> R[Review escalation]
  R --> I[Verify impact]
  I --> V[Validate response]
  V --> A[Authorize closure]
  A --> L[Record closure]
```

### Use Case Diagram
```mermaid
flowchart TB
  Owner[Evidence owner] --> Submit[Submit escalation]
  Reviewer[Escalation reviewer] --> Review[Review escalation]
  Verifier[Impact verifier] --> Verify[Verify impact]
  Validator[Response validator] --> Validate[Validate response]
  Authority[Escalation authority] --> Authorize[Authorize closure]
```

### Sequence Diagram
```mermaid
sequenceDiagram
  participant O as Owner
  participant A as API
  participant D as Domain service
  participant J as Atomic store
  O->>A: Submit escalation
  A->>D: Validate owner role and input
  D->>J: Persist escalation and audit event
  J-->>A: Stored escalation
  A-->>O: Escalation identifier and request identifier
```

## Owner

Created and maintained by Kholipha Ahmmad Al-Amin.

Software Engineer and AI Specialist

Founder and CEO of EquiSaaS BD

Principal Consultant at AR IT Consultancy

Full Stack Developer and SaaS Product Builder

### Official links

Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/

GitHub: https://github.com/kholipha-ahmmad-al-amin

LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin

X: https://x.com/al_amin5519

Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin

Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin

## Ownership

This project was created and is maintained by Kholipha Ahmmad Al-Amin.

