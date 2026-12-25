# Modernizing a Real-Time Market Data Platform

## Project context

The company operated a legacy market-data platform built with WCF Windows Services. It received binary byte streams from an external stock exchange, converted the data into readable market information, and delivered it to internal and external business applications.

The platform processed information such as stock prices, order quantities, order sides, and order identifiers. Delays between receiving exchange data and delivering it to downstream systems affected how quickly users could make buy and sell decisions.

## My role

I took primary accountability for the architectural redesign and project structure. I worked with the project manager on the key technical decisions and led the modernization of the application.

## Architecture and engineering work

I redesigned the tightly coupled WCF solution as a decoupled, event-driven processing platform. The new structure separated:

- Market-data parsing
- Data transformation
- Message routing
- Distribution to consuming applications

The solution used asynchronous processing, Redis Streams, publish/subscribe messaging, Redis caching, and SignalR updates for real-time clients. This made it easier to process high-volume market messages and extend the platform with new feeds and consumers.

## Results

The redesigned platform processed more than 10,000 messages per second with parsing latency below one millisecond and reliability of approximately 99.9%.

It also achieved:

- Approximately 45% higher processing throughput
- Approximately 30% lower query response times
- Approximately 40% lower repeated database reads

## User and business impact

Users experienced faster and more responsive stock navigation. Prices and market changes became available almost immediately, allowing traders and business users to react more quickly when deciding whether to buy or sell.

This project demonstrates my ability to take ownership of an unclear architecture, redesign a legacy real-time system, and connect technical improvements to measurable business outcomes.

## Technologies

WCF, Windows Services, .NET, Redis Streams, Redis, SignalR, asynchronous processing, publish/subscribe messaging, real-time systems, and SQL database optimization.
