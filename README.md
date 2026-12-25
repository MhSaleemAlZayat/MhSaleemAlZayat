<div align="center">

# 🐳 `mhsaleemalzayat/architect:latest`

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,50:0284C7,100:0EA5E9&height=175&section=header&text=Mouhamed%20Saleem%20Al-Zayat&fontSize=36&fontColor=FFFFFF&fontAlignY=38&desc=Senior%20Software%20Engineer%20%E2%80%A2%20Technical%20Architect%20%&descSize=16&descAlignY=62&animation=fadeIn" width="100%" alt="Header Banner" />

<a href="https://alzayat.dev">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=21&duration=3200&pause=1000&color=0EA5E9&center=true&vCenter=true&width=780&lines=docker+run+--rm+-it+mhsaleemalzayat%2Farchitect%3Adotnet8;Exorcising+WCF+Monoliths+Into+.NET+8+Containers...;10%2C000%2B+msg%2Fsec+Pipelines+%40+%3C1ms+Parsing+Latency;Clean+Architecture+%E2%80%A2+Redis+Streams+%E2%80%A2+Docker+%26+K8s" alt="Typing SVG" />
</a>

<br/>

[![Portfolio](https://img.shields.io/badge/Portfolio-alzayat.dev-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://alzayat.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-MhSaleemAlZayat-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/mhsaleemalzayat)
[![Email](https://img.shields.io/badge/Email-Let's_Talk-10B981?style=for-the-badge&logo=minutemailer&logoColor=white)](mailto:mh.saleem.alzayat@hotmail.com)
![Location](https://img.shields.io/badge/Cairo,_EG-Remote_Global-334155?style=for-the-badge&logo=earth&logoColor=38BDF8)


</div>

---

## 📦 `Dockerfile` — How This Engineer Is Built

```dockerfile
# syntax=docker/dockerfile:1.7
FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS senior-architect

LABEL maintainer="Mouhamed Saleem Al-Zayat <mh.saleem.alzayat@hotmail.com>" \
      role="Senior Software Engineer & Technical Architect" \
      uptime="10+ years shipping mission-critical enterprise & fintech systems" \
      specialty="Zero-downtime exorcisms on legacy WCF & Web Forms monoliths"

# Step 1: Purge legacy trauma before mounting Clean Architecture
RUN rm -rf /legacy/4mb_viewstate_payloads \
           /legacy/mystery_singleton_dbcontext \
           /legacy/friday_5pm_manual_deploys \
 && install-stack --runtime=".NET 8 + C#" \
                  --architecture="Clean Architecture + DDD + CQRS" \
                  --streaming="Redis Streams + SignalR" \
                  --containers="Docker + Kubernetes + Azure + AWS" \
                  --workflows="Elsa Workflow + Agentic AI"

# Step 2: Bake in production-verified benchmarks
ENV PIPELINE_THROUGHPUT="10,000+ msg/sec (+45% boost)" \
    PARSING_LATENCY="< 1ms @ 99.9% reliability" \
    DB_READ_PRESSURE="-40% read load | -30% query latency" \
    STORED_PROCS_TUNED="50+ across SQL Server, PostgreSQL & Oracle" \
    SECURITY_CLEARANCE="Gov-Audit-Certified (OAuth2 / OIDC / G2G)"

USER nonroot:architect
EXPOSE 443 6379

HEALTHCHECK --interval=30s --timeout=2s \
  CMD curl -fsS https://alzayat.dev || exit 1

ENTRYPOINT ["dotnet", "Modernize.Everything.dll", "--zero-disruption", "--no-drama"]
```

---

## ⚡ Why `docker pull` Me? (`Before` vs. `After`)

I walk into complex enterprise, fintech, and government systems where *"nobody knows how that service from 2011 works, please don't touch it"*—and turn them into fast, observable, containerized platforms **without breaking downstream consumers**.

| Legacy Symptom (`Exit Code 137`) | After `docker compose up` With Me |
| :--- | :--- |
| 🧟 **15-year-old WCF & Web Forms monolith** held together by tribal knowledge | Swapped mid-flight into containerized **.NET 8** APIs on **Docker & Kubernetes** with zero downstream disruption |
| 🐢 **"Real-time" market feeds** lagging like a history documentary | **10,000+ msg/sec** Pub/Sub pipelines on **Redis Streams + SignalR** with **`< 1 ms`** parsing & **~45% higher throughput** |
| 🔥 **Database CPU pinned at 99%** every Monday at 9:01 AM | Non-blocking async I/O, smart caching (**-40% DB read load**), and **50+ stored procedures** tuned until they confess |
| 🚨 **60-page security audit PDF** blocking production go-live | Hardened **OAuth2 / OIDC / IdentityServer4** SSO, G2G data exchange & **official third-party security certification** |
| 🔌 **On-prem hardware** refusing to talk to modern cloud APIs | Self-deploying background sync bridges connecting **biometric fingerprint devices** straight to **Azure** microservices |

---

## 🏗️ Signature Pattern: Swapping Jet Engines Mid-Flight

```mermaid
flowchart LR
  subgraph Consumers["Consumers (Zero Disruption)"]
    Legacy["Legacy WCF & G2G Clients"]
    Modern["React / Next.js / Angular Apps"]
  end

  subgraph Runtime["Docker & Kubernetes Cluster (.NET 8)"]
    SSO["OAuth2 / OIDC Gateway"]
    API["Clean Architecture & DDD APIs"]
    Elsa["Elsa Workflow Orchestrator"]
    Redis["Redis Streams (10k+ msg/s)"]
    SignalR["SignalR Real-Time Push"]
  end

  subgraph Storage["Tuned Polyglot Data (-40% Read Load)"]
    DB["SQL Server / PostgreSQL / Oracle"]
  end

  Legacy --> SSO
  Modern --> SSO
  SSO --> API
  API --> Elsa
  API --> Redis
  Redis --> SignalR
  SignalR --> Modern
  API --> DB
```

---

## 🚢 `docker ps` — Battle-Tested Production Containers

```text
CONTAINER ID   IMAGE                                   STATUS                    THROUGHPUT / SLA         NAMES
a8f4c10k999    alzayat/market-firehose:redis-signalr   Up (99.9% healthy)        10,000+ msg/s (<1ms)     beltone-fintech-pipeline
e8d2gaca008    alzayat/monolith-exorcist:dotnet8-k8s   Up (Gov-Audit-Certified)  Zero-Downtime Cutover    gaca-moss-modernization
c3b7ooops01    alzayat/biometric-cloud-bridge:azure    Up (SSO + RBAC Active)    On-Prem <-> Cloud Sync   ooops-microservices
d6m9citizen    alzayat/ddd-workflow-engine:clean       Up (Multi-Directorate)    End-to-End Supervised    moss-citizen-intake
```

<details open>
<summary><b>🔥 Click to inspect container specs & case studies</b></summary>
<br/>

- **[`beltone-fintech-pipeline`](https://alzayat.dev/projects/beltone-market-data-pipeline)** — Decoupled a monolithic WCF market-data Windows Service into **Redis Streams + SignalR**, delivering **~45% higher throughput**, **30% lower query latency**, **40% lower DB read load**, and **`< 1 ms`** Market-By-Order parsing while emitting backward-compatible legacy events in parallel.
- **[`gaca-moss-modernization`](https://alzayat.dev/projects/gaca-moss-modernization)** — Led civil aviation (**GACA**) and Ministry backend modernization from WCF/Web Forms to **.NET 8**, **Docker/Kubernetes**, **Elsa Workflow**, and **Angular**—achieving official security compliance certification for New Administrative Capital deployments.
- **[`ooops-microservices`](https://alzayat.dev/projects/ooops-azure-microservices)** — Decomposed an ASP.NET MVC monolith into **Azure**-hosted **.NET Core** microservices secured by **IdentityServer4 (OAuth2/OIDC)**, paired with an automated biometric fingerprint hardware-to-cloud sync service.
- **[`moss-citizen-intake`](https://alzayat.dev/projects/moss-cards-registration-ddd)** — Replaced paper-heavy citizen queues with a remote intake and multi-directorate supervised verification engine built on **Clean Architecture & Domain-Driven Design**.

</details>

---

## 🧬 `docker history` — Image Layers & Tech Stack

**Backend & .NET Ecosystem**  
![.NET 8](https://img.shields.io/badge/.NET_8-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![C#](https://img.shields.io/badge/C%23-239120?style=flat-square&logo=csharp&logoColor=white)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![SignalR](https://img.shields.io/badge/SignalR-0082C9?style=flat-square&logo=dotnet&logoColor=white)
![Elsa Workflow](https://img.shields.io/badge/Elsa_Workflow-0EA5E9?style=flat-square)
![EF Core](https://img.shields.io/badge/EF_Core-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![Clean Architecture & DDD](https://img.shields.io/badge/Clean_Arch_%26_DDD-0F172A?style=flat-square)

**Containers, Cloud, Streaming & Databases**  
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white)
![Azure](https://img.shields.io/badge/Microsoft_Azure-0078D4?style=flat-square&logo=microsoftazure&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=FF9900)
![Redis Streams](https://img.shields.io/badge/Redis_Streams-DC382D?style=flat-square&logo=redis&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=flat-square&logo=microsoftsqlserver&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-F80000?style=flat-square&logo=oracle&logoColor=white)

**Security, Frontend & Modern Workflows**  
![OAuth2 / OIDC](https://img.shields.io/badge/OAuth2_%2F_OIDC-EB5424?style=flat-square&logo=auth0&logoColor=white)
![IdentityServer4](https://img.shields.io/badge/IdentityServer4-1E293B?style=flat-square&logo=letsencrypt&logoColor=38BDF8)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Agentic AI](https://img.shields.io/badge/Agentic_AI-7C3AED?style=flat-square)

---

## 📜 `docker logs --tail 5` — Unsolicited Architectural Truths

```log
[WARN]  A "microservice" sharing database tables with six other services is just a monolith with extra network bills.
[PERF]  If your market-data feed takes 400ms to deliver a price tick, that's not real-time—that's a history documentary.
[INFO]  Legacy WCF code isn't evil; it paid the company's bills for a decade. Respect it, wrap it in dual-emission adapters, and strangle-fig it cleanly.
[CRIT]  Injecting DbContext directly into a UI layer triggers an automatic "Request Changes" faster than a <1ms Redis Stream read.
[OK]    From Palm PDA warehouse scanners to Kubernetes & Agentic AI—hype cycles come and go, clean domain boundaries outlive them all.
```

---

<div align="center">

### 🤝 `docker network connect` — Available for Freelance Architecture, `.NET` Modernization & Senior Roles

**[🌐 Explore Full Case Studies & Engineering Blog at alzayat.dev →](https://alzayat.dev)**

</div>
