# MOSS Citizen Registration and Supervised Verification Platform

## Project context

The Ministry of Social Solidarity had a program supporting orphaned children. Payments for related services had traditionally been recorded on paper receipts. Because those receipts did not contain enough information to identify the people responsible for the children, the Ministry needed a reliable way to collect additional information and verify eligibility.

The existing process required citizens from different governorates to travel to one central location or visit a local directorate in person. This created long journeys, waiting times, and overcrowding for citizens and Ministry staff.

## The solution

I designed and built a single-page web application that allows citizens to submit their personal information remotely and upload an image of their receipt. A back-office web application then distributes each submission to the appropriate directorate or department across the country based on defined routing criteria.

Officials in each directorate can assign submissions to staff members for follow-up. Staff review the submitted information, verify the case, and coordinate with eligible citizens through scheduled appointments when an in-person visit is necessary.

## Workflow and business rules

The platform uses a controlled workflow for reviewing and approving each submission:

- A citizen submits personal information and receipt evidence.
- The system routes the case to the relevant directorate or department.
- An official assigns the case to a staff member.
- The staff member reviews the data and verifies the eligibility information.
- Every staff action requires approval from the staff member's direct supervisor.
- The case can be completed remotely when all submitted information satisfies the established criteria.
- An appointment is scheduled when additional direct coordination is required.

The approval rule creates accountability around every case decision and gives the Ministry a consistent way to manage incomplete or uncertain information.

## My role

I owned the complete delivery lifecycle. My responsibilities covered requirements gathering, system and domain design, architecture, implementation, unit testing, deployment, and coordination of the workflow from citizen submission through final approval.

I used Domain-Driven Design and Clean Architecture to keep the eligibility rules and case-processing workflow separate from the web and persistence layers.

## Impact

The platform removed much of the need for citizens to travel to a central office or repeatedly visit local directorates. Citizens can submit their information remotely, while Ministry teams can distribute, assign, review, and approve cases through one coordinated process.

The new workflow reduced waiting and overcrowding, improved the quality of the information available to staff, and made it possible to complete eligible cases without direct citizen interaction when the submitted evidence was sufficient.

## What this project demonstrates

This project demonstrates my ability to translate a paper-based public-service process into a secure, auditable digital workflow and to own the full delivery lifecycle of a citizen-facing government platform.

## Technologies

.NET 6, ASP.NET, single-page web application, Domain-Driven Design, Clean Architecture, Entity Framework Core, SQL Server, workflow-based business rules, file upload, unit testing, and deployment automation.
