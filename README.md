# OpsView – Retail Operations Dashboard

A responsive retail operations dashboard built with React, TypeScript, and Recharts to help retail managers monitor business performance, track orders, review inventory, and identify operational alerts.

## 1. Project Overview

OpsView is a frontend dashboard designed to provide retail managers with a centralized view of important business operations.

It presents key performance indicators, charts, order information, inventory status, and operational alerts in an organized interface.

The project uses local mock retail data to demonstrate how a real-world retail operations dashboard could work.

## 2. Business Problem

Retail managers often need to monitor several operational activities, including sales performance, customer orders, inventory availability, and business alerts.

Managing these activities separately can make it difficult to identify problems and make timely decisions.

OpsView addresses this problem by presenting important operational information in a single dashboard.

### Primary Stakeholder

Retail store managers and operations managers.

### Decisions Supported

- Monitor overall business performance.
- Identify pending orders.
- Review inventory availability.
- Understand sales trends.
- Identify operational alerts requiring attention.

## 3. Key Features

- **Dashboard Overview:** Displays important retail KPIs.
- **Revenue Analytics:** Visualizes revenue trends.
- **Orders:** Presents order information and order statuses.
- **Inventory:** Displays product and stock information.
- **Analytics:** Provides visual summaries of retail performance.
- **Operational Alerts:** Displays alerts and supports severity filtering, marking alerts as read, and resolving alerts.
- **Alert Persistence:** Uses LocalStorage to retain alert read status.
- **Responsive Layout:** Supports desktop, tablet, and mobile screen sizes.
- **Data Visualization:** Uses Recharts to display retail information.
- **Lazy Loading:** Loads dashboard pages and chart components separately.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Recharts | Data visualization |
| React Router | Page navigation |
| CSS | Styling and responsive layouts |
| LocalStorage | Persistent alert read status |
| Git and GitHub | Version control and source code hosting |

## 5. Project Structure

```text
OpsView-Retail-Operations-Dashboard/
│
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── layout/
│   ├── pages/
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
│
├── docs/
│   ├── Implementation-Documentation.md
│   ├── Project-Requirements.md
│   └── Testing-and-Validation.md
│
├── screenshots/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code or another code editor

### Step 1: Clone the repository

```bash
git clone https://github.com/ruchikachetan/OpsView-Retail-Operations-Dashboard.git
```

### Step 2: Navigate to the project directory

```bash
cd OpsView-Retail-Operations-Dashboard
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 7. Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The production files are generated inside the `dist` directory.

## 8. Performance and Quality

The project includes several frontend optimization practices:

- Lazy loading for application routes.
- Lazy loading for dashboard chart components.
- Reusable React components.
- Responsive CSS layouts.
- Separate vendor chunks for React and Recharts.
- Production build verification.
- Lighthouse performance and accessibility evaluation.

Note: Lighthouse measurements can vary between test runs. Comprehensive manual keyboard navigation testing remains pending.

## 9. Data and Limitations

- The dashboard currently uses local mock retail data.
- It does not connect to a live retail database, backend, or REST API.
- Dashboard figures are demonstration data and should not be treated as actual business results.
- Alert read status is stored locally in the browser.
- Authentication and role-based access are outside the current project scope.
- Advanced order and inventory search and filtering are not implemented.

## 10. Future Improvements

- Integrate a backend API and live retail database.
- Add authentication and role-based access.
- Support real-time inventory and order updates.
- Introduce order and inventory search and filtering.
- Introduce date-based reporting and advanced analytics.
- Add automated component and integration tests.
- Improve monitoring and performance measurement.
- Complete comprehensive keyboard accessibility testing.

## 11. Project Objective

This project was developed as part of the Arrowstack Frontend Development Internship.

The objective was to demonstrate practical frontend development skills through a responsive, reusable, and performance-conscious retail operations dashboard.

---

**Project:** OpsView – Retail Operations Dashboard  
**Internship:** Arrowstack Frontend Development Internship  
**Technology:** React, TypeScript, Vite, Recharts.