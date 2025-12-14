# JD Recruiter (GitHub Profile Search via Job Description)

A small tool for HR / Recruiters to find relevant GitHub users by pasting a **Job Description (JD)**.

## What this app does

1. You paste a job description into the UI
2. The **AI Agent** (built in **Flowise**) extracts structured requirements (location, skills, cloud, etc.)
3. The agent then builds and runs a GitHub search query and returns a list of candidate GitHub usernames
4. The agent fetches details for each GitHub user and the UI renders the results

## Architecture

- **Frontend**: React + TypeScript + Vite
- **AI Agent / Backend**: Flowise (Agent Flows)
- **External APIs**:
  - OpenAI (LLM) via OpenAI-compatible API model
  - GitHub API (search + user details)

## Flowise agent exports

The exported Flowise agent flows used in this project are committed under:

- `flowise/JD Finder Agents.json`
- `flowise/JD Finder with Multi Agent Agents.json`

Import these JSON files into your Flowise instance to recreate the agent flows.

## Prerequisites

- Node.js + npm
- A running Flowise instance (I used Docker)
- Credentials configured in Flowise:
  - **OpenAI model / OpenAI-compatible API** (used by the agent)
  - **GitHub credentials** (recommended to avoid rate limits)

> Note: You must configure the OpenAI model and GitHub token inside Flowise for the agent to work end-to-end.

## Run the frontend

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Vite will print the local URL (usually http://localhost:5173).

## Run Flowise

Follow the official Flowise documentation.

For this implementation, Flowise was set up using Docker.

## Sample Job Description

Use the following JD to test the application:

### Technical Architect Job Description

**Location:** Chennai, Tamil Nadu (Hybrid options)  
**Job Type:** Full-Time

#### Role Overview

We are hiring a Technical Architect to design and oversee the implementation of scalable IT solutions. This role demands strong technical leadership to align system architecture with business goals.

#### Responsibilities

- Design system architecture blueprints and technical specifications.
- Evaluate and select cloud technologies (AWS, Azure, GCP) and frameworks.
- Lead technical teams and ensure adherence to architectural standards.
- Collaborate with stakeholders to define requirements.

#### Required Skills & Qualifications

- **Cloud:** AWS, Azure, or GCP expertise.
- **Architecture:** Microservices, API Design (REST/GraphQL), Event-Driven systems.
- **DevOps:** Docker, Kubernetes, CI/CD experience.
- **Programming Languages:** Proficiency in Java, Python, C#, or JavaScript.
- **Databases:** SQL/NoSQL experience.
- **Experience:** 7+ years in tech, 3+ in architecture role; relevant degree required.

#### Preferred Location

Role based in Chennai; preference for hybrid work model.
