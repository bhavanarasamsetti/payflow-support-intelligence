# PayFlow Support Intelligence

> **AI-powered customer support automation platform for FinTech operations.**  
> Automatically classifies customer support tickets, detects priority and sentiment, orchestrates workflows with n8n, synchronizes business systems, and provides real-time operational analytics.

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4.1_Mini-412991?logo=openai&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-Workflow-EA4B71?logo=n8n&logoColor=white)

</p>

---

# Overview

Customer support teams often spend valuable time manually reviewing tickets, assigning priorities, updating multiple business tools, and notifying the appropriate teams.

**PayFlow Support Intelligence** automates this entire workflow using Artificial Intelligence and workflow automation.

The platform classifies incoming tickets using **OpenAI GPT-4.1 Mini**, determines priority and sentiment, routes requests through **n8n**, synchronizes operational systems including **Google Sheets** and **Notion**, sends **Slack notifications**, and visualizes business insights through a modern analytics dashboard.

---

# Architecture

<p align="center">

<img src="docs/architecture.png" width="100%">

</p>

---

# Key Capabilities

- AI-powered support ticket classification
- Automatic priority detection
- Customer sentiment analysis
- Workflow orchestration using n8n
- Google Sheets synchronization
- Notion integration
- Slack team notifications
- Interactive analytics dashboard
- Enterprise-inspired user interface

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

| Layer | Technologies |
|--------|--------------|
| **Frontend** | React • TypeScript • Vite |
| **Backend** | Node.js • Express |
| **Artificial Intelligence** | OpenAI GPT-4.1 Mini |
| **Workflow Automation** | n8n |
| **Business Integrations** | Google Sheets • Notion • Slack |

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
│   └── main.tsx
│
├── README.md
├── package.json
├── vite.config.js
└── .gitignore
```

---

# Getting Started

## Clone Repository

```bash
git clone https://github.com/bhavanarasamsetti/payflow-support-intelligence.git
```

```bash
cd payflow-support-intelligence
```

---

## Install Frontend

```bash
npm install
```

---

## Run Frontend

```bash
npm run dev
```

---

## Run Backend

```bash
cd server

npm install

npm start
```

---

# Future Enhancements

- AI-generated response recommendations
- Authentication and role-based access
- Vector search for historical tickets
- Multi-language ticket processing
- Email workflow automation
- Knowledge base integration
- Real-time monitoring and alerting

---

# Author

**Bhavana**

AI Engineer • Full Stack Developer

GitHub: https://github.com/bhavanarasamsetti

---

If you found this project interesting, consider giving it a ⭐ on GitHub.