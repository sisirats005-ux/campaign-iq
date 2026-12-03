# CampaignIQ

**Live demo:** https://campaign-iq-zeta.vercel.app (uses sample data; AI replies are pre-written)

## AI-Powered Customer Engagement and Campaign Automation Platform

CampaignIQ is a modern SaaS platform designed to help businesses understand customer behavior, create personalized marketing campaigns, automate customer engagement, and analyze campaign performance.

The platform is being developed toward an agentic AI architecture where AI can analyze customer data, recommend campaign strategies, generate personalized content, and assist with campaign automation while keeping humans in control through an approval workflow.

---

## Overview

CampaignIQ brings customer intelligence, campaign creation, AI assistance, automation, and analytics into a single platform.

A typical campaign workflow is:

Customer Data
↓
Customer Segmentation
↓
AI Campaign Strategy
↓
Personalized Content Generation
↓
Human Approval
↓
Campaign Execution
↓
Performance Analytics
↓
AI-Powered Insights

---

## Current Features

- Customer management
- Customer segmentation
- Campaign management
- Campaign creation workflow
- AI campaign strategy interface
- AI-powered content generation interface
- AI Copilot
- Human-in-the-loop approval workflow
- Campaign automation workflows
- Campaign analytics
- Revenue and ROI tracking
- Customer engagement insights
- Responsive SaaS dashboard
- API-ready service architecture

---

## AI Capabilities

The planned AI system will be able to:

- Analyze customer behavior
- Identify useful customer segments
- Recommend campaign strategies
- Generate personalized campaign content
- Recommend communication channels and timing
- Analyze campaign performance
- Generate actionable marketing insights
- Assist with campaign automation

AI-generated actions will go through a human approval layer before execution.

---

## Agentic AI Architecture

```text
Next.js / React
       |
       v
Node.js + Express REST API
       |
       v
Firebase
       |
       v
LangChain
       |
       v
LangGraph Agent
       |
       v
LLM + Tools
       |
       v
Human Approval
       |
       v
Campaign Execution
       |
       v
Analytics
```

Planned agent workflow:

```text
Campaign Request
       |
       v
Analyze Customer Data
       |
       v
Identify Target Segment
       |
       v
Generate Campaign Strategy
       |
       v
Generate Personalized Content
       |
       v
Evaluate Campaign
       |
       v
Human Approval
       |
       v
Execute Campaign
       |
       v
Analyze Results
```

---

## Technology Stack

### Current

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts
- Mock data
- API service abstraction

### Planned

- Node.js
- Express.js
- Firebase Authentication
- Firebase Firestore
- LangChain
- LangGraph
- LLM APIs
- Tool Calling
- Google Cloud Platform

---

## Application Modules

### Dashboard

Overview of campaign performance, customer engagement, revenue, ROI, and AI-generated insights.

### Customers

Customer information, engagement scores, customer value, activity history, and customer-level insights.

### Segments

Customer grouping based on behavior, engagement, purchase history, and other attributes.

### Campaigns

Campaign creation, management, scheduling, and performance tracking.

### AI Copilot

An AI assistant for campaign creation, customer analysis, and performance analysis.

### Approvals

A human-in-the-loop workflow where AI-generated campaign recommendations can be reviewed, modified, approved, or rejected.

### Automation

Campaign automation workflows based on customer events and conditions.

### Analytics

Campaign performance, engagement, conversion, revenue, and ROI analytics.

---

## Project Structure

```text
campaign-iq/
|
├── app/
|   ├── dashboard/
|   |   ├── analytics/
|   |   ├── automation/
|   |   ├── campaigns/
|   |   ├── customers/
|   |   ├── segments/
|   |   ├── approvals/
|   |   ├── ai-copilot/
|   |   └── settings/
|
├── components/
├── lib/
|   ├── services/
|   ├── mock-data/
|   └── ...
├── public/
├── styles/
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/sisirats005-ux/campaign-iq.git
cd campaign-iq
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Development Roadmap

### Frontend

- [x] SaaS dashboard
- [x] Customer management
- [x] Customer segmentation
- [x] Campaign management
- [x] Campaign creation workflow
- [x] AI Copilot interface
- [x] Approval workflow
- [x] Analytics dashboard
- [x] Automation workflow
- [x] Settings

### Backend

- [ ] Node.js backend
- [ ] Express REST API
- [ ] API validation
- [ ] Authentication
- [ ] Database integration
- [ ] Campaign APIs
- [ ] Customer APIs
- [ ] Analytics APIs

### AI Engineering

- [ ] LLM integration
- [ ] LangChain integration
- [ ] Prompt engineering
- [ ] Tool calling
- [ ] LangGraph agent
- [ ] Multi-step agent workflow
- [ ] Human-in-the-loop execution
- [ ] AI campaign evaluation
- [ ] AI performance analysis

### Infrastructure

- [ ] Firebase Authentication
- [ ] Firebase Firestore
- [ ] Production database
- [ ] Backend deployment
- [ ] Frontend deployment
- [ ] Google Cloud deployment
- [ ] Monitoring and logging

---

## Future Improvements

- Real-time customer data
- Multi-channel campaign execution
- Email integration
- SMS integration
- Advanced customer segmentation
- AI-powered campaign optimization
- Agent memory
- Tool-based AI actions
- Campaign A/B testing
- Advanced analytics
- AI-generated performance reports
- Multi-tenant SaaS architecture
- Role-based access control

---

## Screenshots

### Dashboard

Add dashboard screenshot here.

### Campaign Creation

Add campaign creation screenshot here.

### AI Copilot

Add AI Copilot screenshot here.

### Analytics

Add analytics screenshot here.

---

## Project Status

CampaignIQ is currently in the frontend MVP stage.

The current version focuses on the product experience, core workflows, dashboard, campaign management, AI interaction interfaces, approvals, automation, and analytics.

The backend and agentic AI infrastructure will be developed incrementally.

---