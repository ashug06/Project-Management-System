# Technical Summary & Design Decisions

## 1. Architecture: Schema-First GraphQL
**Decision:** I chose a strictly typed GraphQL schema using `graphene-django`.
**Why:** This allows the frontend to fetch exactly the data it needs (e.g., nesting comments inside tasks inside projects) in a single request, avoiding the "N+1" query problem common in REST APIs.

## 2. Multi-tenancy Approach
**Decision:** Logical Isolation (Shared Database).
**Why:** Given the scope, I implemented logical isolation where every top-level query requires an `org_slug`. This ensures data separation without the infrastructure complexity of multi-database tenants.

## 3. Frontend State Management
**Decision:** Apollo Client Cache.
**Why:** Instead of Redux, I leveraged Apollo's normalized cache. Mutations (like moving a card) automatically update the UI via `refetchQueries` or automatic cache normalization, resulting in a snappy user experience.

## 4. Trade-offs & Future Improvements
* **Authentication:** Currently relies on a hardcoded organization context for the MVP. Production would require JWT (JSON Web Tokens).
* **Testing:** Implemented basic unit tests for models (`core/tests.py`). Future work would add Integration tests for the GraphQL resolvers.
* **UI:** Used click-to-move for the Kanban board. A future version would implement `dnd-kit` for true drag-and-drop interactions.