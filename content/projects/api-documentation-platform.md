# Building an API Documentation and Version Management Platform

## Project context

The General Authority of Civil Aviation worked with multiple external companies and internal teams to develop and integrate its software systems. As the number of contributors grew, the Authority needed a consistent way to document its application programming interfaces and keep their contracts available to everyone who depended on them.

The goal was to create a central application where API owners could record each API's details, manage its versions, organize endpoints, and monitor the lifecycle of each published contract.

## The solution

I owned the solution end to end, including its architecture, domain model, version-management workflow, endpoint organization, comparison features, and Postman export. I built a Postman-style web application that organizes APIs into projects and versions. Each project can include production and UAT server URLs, while each version moves through a controlled lifecycle from Draft to Approved.

The platform supports:

- Nested collections for organizing endpoints by business area
- HTTP methods, URLs, path and query parameters
- Request-body schemas and expected responses by status code
- Version comparison to identify endpoint changes
- Postman Collection v2.1 export for direct use by consuming teams
- Human-friendly project, version, and endpoint URLs

The application focuses on API contract documentation. Live request execution remains outside the current scope, keeping the product focused on maintaining accurate, shareable interface definitions.

## Technical design

The solution uses ASP.NET Core MVC on .NET 10 with a layered architecture:

- Domain layer for entities, value objects, and aggregates
- Application layer for CQRS commands, queries, and DTOs
- Persistence layer using Entity Framework Core and SQL Server
- Infrastructure layer for cross-cutting concerns and integrations
- MVC layer for the web interface and user workflows

Commands and queries are handled through a dispatcher pattern, and the application includes unit tests with xUnit and Shouldly.

## User and organizational impact

The platform gives API owners and contributing teams one place to understand the current contract of an integration. It improves handover between teams, makes version changes easier to review, and lets consumers export a documented API into Postman without recreating the collection manually.

For the Authority, this creates a clearer governance process for APIs developed by multiple organizations and reduces the risk of teams working from outdated or incomplete endpoint information.

## What this project demonstrates

This project demonstrates my ability to own a product from architecture through implementation, turn a coordination problem between many engineering teams into a focused internal product, model versioned API contracts, and design a maintainable .NET application around real collaboration workflows.
