# PayFlow Support Intelligence

> **AI-powered customer support automation platform for FinTech operations.**  
> Automatically classifies customer support tickets, detects priority and sentiment, orchestrates workflows with n8n, synchronizes business systems, and delivers real-time operational analytics through an enterprise dashboard.

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4.1_Mini-412991?logo=openai&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-Workflow-EA4B71?logo=n8n&logoColor=white)

</p>

<p align="center">

## 🚀 Live Demo

| Resource | Link |
|----------|------|
| 🌐 Live Application | https://payflow-support-intelligence.vercel.app |
| ⚙️ Backend API | https://payflow-support-backend-610039392906.europe-west3.run.app/api/tickets |



</p>

---
<p align="center">

<img src="screenshots/dashboard.png" width="95%">

</p>


---

# Project Overview

Customer support teams often spend significant time manually reviewing tickets, assigning priorities, updating multiple systems and notifying different teams.

**PayFlow Support Intelligence** demonstrates how Artificial Intelligence and workflow automation can streamline these operations through a single intelligent platform.

The application automatically:

- Classifies customer support tickets
- Detects ticket priority and customer sentiment
- Routes requests using n8n workflows
- Synchronizes Google Sheets and Notion
- Sends Slack notifications
- Visualizes operational insights through a React dashboard

---



# System Architecture

<p align="center">

<img src="docs/architecture.png" width="100%">

</p>

The system combines AI-powered ticket classification, workflow automation, and business integrations to streamline enterprise customer support operations.

---

# Key Features

### AI Intelligence

- AI-powered ticket classification
- Automatic priority detection
- Customer sentiment analysis
- Intelligent response routing

### Workflow Automation

- End-to-end workflow orchestration using n8n
- Automated business process execution
- Real-time ticket processing

### Business Integrations

- Google Sheets synchronization
- Notion database updates
- Slack team notifications

### Dashboard

- Executive operations dashboard
- Ticket monitoring
- Workflow visualization
- Business analytics
- Enterprise-inspired UI

---

# Application Preview


---

## Tickets

![Tickets](screenshots/tickets.png)

---

## Workflow

![Workflow](screenshots/workflow.png)

---

## Analytics

![Analytics](screenshots/analytics.png)

---

## Project Overview

![Project Overview](screenshots/about.png)

---

# Technology Stack

| Category | Technologies |
|------------|------------------------------------------------|
| Frontend | React • TypeScript • Vite |
| Backend | Node.js • Express |
| Artificial Intelligence | OpenAI GPT-4.1 Mini |
| Workflow Automation | n8n |
| Containerization | Docker |
| Deployment | Google Cloud Run • Vercel |
| Business Integrations | Google Sheets • Notion • Slack |

---

# Business Workflow

```text
Customer submits ticket
          │
          ▼
Express API
          │
          ▼
OpenAI GPT-4.1 Mini
          │
          ▼
n8n Automation
      ┌────┼────┐
      ▼    ▼    ▼
 Google Sheets
 Notion
 Slack
          │
          ▼
Analytics Dashboard
```

# Project Structure

```text
payflow-support-intelligence
│
├── docs/
│   └── architecture.png
│
├── screenshots/
│
├── public/
│
├── server/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── README.md
├── package.json
├── vite.config.js
└── .gitignore
```
# Getting Started

## Prerequisites

Before running the project, make sure you have the following installed:

- Node.js (v18 or above)
- npm
- OpenAI API Key
- n8n (Cloud or Self-Hosted)

---

# Installation

## Clone the Repository

```bash
git clone https://github.com/bhavanarasamsetti/payflow-support-intelligence.git
```

```bash
cd payflow-support-intelligence
```

---

## Install Frontend Dependencies

```bash
npm install
```

---

## Install Backend Dependencies

```bash
cd server
npm install
```

---

# Docker

The backend is containerized using Docker for local development and deployment to Google Cloud Run.

Build the Docker image:

```bash
cd server
docker build -t payflow-support-backend .
```

Run the container:

```bash
docker run -p 5001:5001 payflow-support-backend
```
---

# Environment Variables

Create a `.env` file inside the **server** directory.

```env
NOTION_API_KEY=your_notion_api_key
NOTION_DATABASE_ID=your_database_id
OPENAI_API_KEY=your_openai_api_key
PORT=5001
```

The following credentials must also be configured inside n8n:

- OpenAI
- Google Sheets
- Notion
- Slack

> Google Sheets, Notion and Slack credentials are configured inside the n8n workflow.

---

# Running the Application

### Start Backend

```bash
cd server
npm start
```

---

### Start Frontend

```bash
npm run dev
```

Local Development URLs:

```text
Frontend : http://localhost:5173

Backend : http://localhost:5001
```

---

# Running the Complete Workflow

The application uses **three separate n8n workflows**.

Import all workflow JSON files from the `docs` folder into your own n8n workspace.

```
docs/
├── 01-demo-workflow.json
├── 02-support-automation-workflow.json
└── 03-analytics-workflow.json
```

---

## Configure Credentials

Before activating the workflows, configure your own credentials for:

- OpenAI API
- Google Sheets
- Notion
- Slack

Replace all credentials inside n8n with your own accounts.

---

## Workflow Order

### 1. Demo Workflow

Start this workflow first.

Purpose:

- Resets the demo environment
- Generates sample support tickets
- Simulates incoming customer requests

---

### 2. Support Automation Workflow

After the demo workflow finishes, activate:

```
02-support-automation-workflow.json
```

This workflow:

- Classifies tickets using GPT-4.1 Mini
- Detects priority
- Detects sentiment
- Updates Google Sheets
- Updates Notion
- Sends Slack notifications

---

### 3. Analytics Workflow

Finally run:

```
03-analytics-workflow.json
```

This workflow calculates dashboard analytics and weekly reporting metrics from the processed ticket data.

---

After all workflows are running, refresh the dashboard to view the updated data.

# API Endpoints

| Method | Endpoint | Description |
|----------|----------------|-----------------------------|
| GET | `/api/tickets` | Retrieve all support tickets |
| POST | `/api/classify` | AI ticket classification |
| GET | `/api/analytics` | Analytics summary |

---

# Deployment

| Component | Platform |
|------------|-----------|
| Frontend | Vercel |
| Backend | Google Cloud Run |
| Containerization | Docker |
| Workflow Automation | n8n |
| Database | Notion |
| Business Integrations | Google Sheets • Notion • Slack |

The backend is containerized using **Docker** and deployed to **Google Cloud Run**, while the frontend is deployed to **Vercel**. Workflow automation is orchestrated using **n8n**.

**Backend API Endpoint**

`https://payflow-support-backend-610039392906.europe-west3.run.app/api/tickets`

## CI/CD and Container Build Validation

PayFlow Support Intelligence uses **GitHub Actions** to automate code quality checks, backend testing, and Docker image build validation.

### 1. Continuous Integration (CI)

The CI workflow runs automatically when code is pushed to the `main` branch or a pull request targets `main`.

It performs the following checks:

- **Frontend validation:** Installs dependencies, runs lint checks, and builds the React application.
- **Backend testing:** Installs backend dependencies and executes automated tests.
- **Automated feedback:** Reports whether the checks pass or fail through GitHub Actions.

### 2. Backend Container Build Validation

A separate GitHub Actions workflow validates the backend Docker image when relevant backend files or the workflow itself change on `main`, including relevant pull requests.

The workflow:

- Checks out the repository.
- Builds the backend Docker image using `server/Dockerfile`.
- Verifies that the image can be built successfully.

The image is built on a GitHub-hosted runner. It is not pushed to Google Cloud Artifact Registry, and the workflow does not deploy a new version to Google Cloud Run.

### 3. Continuous Deployment (CD)

The application is already deployed to Google Cloud Run. However, automatic deployment from GitHub Actions to Cloud Run has not yet been implemented.

The existing workflows establish a foundation for a future CD pipeline, in which validated backend changes could be automatically deployed to Cloud Run after the required deployment configuration is added.

### Workflow Status

Both GitHub Actions workflows have completed successfully, demonstrating automated frontend checks, backend tests, and backend Docker image build validation.

**Technologies:** GitHub Actions • Docker • Node.js • React • TypeScript • Google Cloud Run

# Future Enhancements

- AI-generated customer reply suggestions
- Authentication & role-based access
- Vector search for historical tickets
- Multi-language support
- Email workflow automation
- Knowledge base integration

---



# Author

**Bhavana**

AI Engineer

- GitHub: https://github.com/bhavanarasamsetti
- LinkedIn: https://www.linkedin.com/in/bhavana-rasamsetti-a89191349/

# License

This project is licensed under the MIT License.

---

## ⭐ Support

If you found this project helpful or interesting, consider giving it a **star** on GitHub.