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

# Why This Project?

This project was designed to simulate a real-world enterprise customer support workflow rather than a simple AI demo.

It combines **Large Language Models**, **workflow automation**, **business integrations**, and a **modern frontend dashboard** into one complete application similar to what many FinTech companies use internally.

---

# System Architecture

<p align="center">

<img src="docs/architecture.png" width="100%">

</p>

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

## Dashboard

![Dashboard](screenshots/dashboard.png)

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
| Business Integrations | Google Sheets • Notion • Slack |

---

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

# Environment Variables

Create a `.env` file inside the **server** directory.

```env
OPENAI_API_KEY=your_openai_api_key
PORT=5001
```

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

The application will be available at:

```text
Frontend : http://localhost:5173

Backend : http://localhost:5001
```

---

# n8n Workflow

The project uses **n8n** as the workflow orchestration engine.

Responsibilities include:

- Ticket routing
- Business workflow automation
- Google Sheets synchronization
- Notion updates
- Slack notifications

Import the provided workflow into your n8n instance and configure the required credentials before running the automation.

---

# API Endpoints

| Method | Endpoint | Description |
|----------|----------------|-----------------------------|
| GET | `/api/tickets` | Retrieve all support tickets |
| POST | `/api/classify` | AI ticket classification |
| GET | `/api/analytics` | Analytics summary |

---

# Deployment

This project can be deployed using:

- Vercel (Frontend)
- Render / Railway (Backend)
- n8n Cloud or Self-hosted n8n

---

# Future Enhancements

- AI-generated customer reply suggestions
- Authentication & role-based access
- Vector search for historical tickets
- Multi-language support
- Email workflow automation
- Knowledge base integration
- Real-time monitoring
- Performance analytics
- Agent productivity insights

---

# Key Learning Outcomes

This project demonstrates practical experience with:

- Building enterprise-style React applications
- Developing REST APIs using Express
- Integrating Large Language Models using OpenAI
- Designing AI-powered business workflows
- Workflow automation with n8n
- Connecting multiple business systems
- Building interactive dashboards
- Designing scalable support operations

---

# Author

**Bhavana**

AI Engineer • Full Stack Developer

GitHub:
https://github.com/bhavanarasamsetti

---

# License

This project is licensed under the MIT License.

---

## ⭐ Support

If you found this project helpful or interesting, consider giving it a **star** on GitHub.