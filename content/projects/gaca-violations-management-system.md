# Modernizing GACA's Violations Management System

## Project context

The General Authority of Civil Aviation (GACA) operated a legacy ASP.NET Web Forms application for managing aviation violations. The application had become difficult to adapt as new policies introduced more detailed business rules and a workflow-driven review process.

The system needed to support different violation categories, including individual violations, air-carrier violations, and company violations. It also needed to distinguish between temporary violations, where information was incomplete and could be corrected, and permanent violations that could continue through the formal decision process.

## My role

I worked with the engineering team during a rapid modernization effort. I was responsible for the architectural direction and for building the core application that coordinated the violation rules and workflow behavior.

## Architecture and engineering work

We chose a modular monolith with Clean Architecture. This gave the team a clear separation between the domain rules, application use cases, infrastructure integrations, and API layer while keeping the delivery model simple for the modernization timeline.

I integrated Elsa Workflow to model the business process explicitly. The workflow covered the violation lifecycle from registration and verification through committee review, voting, chairman decision, and invoice creation. A separate objection process handled objections after a decision.

The core application resolved the conflict between incomplete temporary violations and permanent violations. It applied the correct rules for each violation category and allowed incomplete records to return for missing requirements without losing their place in the overall process.

The platform also included dynamic violation forms and attachments, role-based permissions, audit logging, notifications, digital signatures, decision-document generation, and revenue integrations.

## Technical design

- Clean Architecture with domain-driven design
- Elsa Workflow for the 14-step violation process
- CQRS for application commands and queries
- Entity Framework Core with SQL Server
- FastEndpoints for the API layer
- Separate application and workflow data schemas
- Role-based access control and audit trails

## Result

The modernization gave GACA a maintainable foundation for applying changing aviation policies. Business rules became visible in the workflow instead of being hidden inside a legacy Web Forms codebase, and the system could handle the different violation categories and correction paths in a consistent way.

The delivered system was running in UAT and provided an end-to-end process for registering violations, reviewing them, recording decisions, handling objections, and creating revenue invoices.

## What this project demonstrates

This project demonstrates my ability to modernize a policy-heavy government application, choose an architecture that fits delivery constraints, model complex business processes explicitly, and take ownership of the core domain design.
