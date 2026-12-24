# OpsView – Retail Operations Dashboard
## Project Requirements Document

## 1. Project Overview

OpsView is a frontend-based Retail Operations Dashboard designed to help retail operations managers monitor important business information through a centralized interface.

The dashboard presents key performance indicators (KPIs), charts, order information, inventory details, and operational alerts.

The application is developed using React, TypeScript, CSS, and Recharts. It uses locally maintained mock data to demonstrate retail operations.

## 2. Problem Statement

Retail operations involve monitoring multiple areas, including revenue, orders, inventory, and operational alerts.

When this information is not presented in one place, it can become difficult to understand the current operational situation.

OpsView addresses this problem by providing a centralized dashboard where users can view important retail information and monitor operational activity.

### Expected Outcome

- Provide a centralized view of retail performance.
- Display important business KPIs.
- Present revenue, order, and category trends through charts.
- Display order and inventory information.
- Highlight operational alerts.
- Provide a responsive and easy-to-use interface.

## 3. Stakeholder Identification

**Primary Stakeholder:** Retail Operations Manager.

### Decisions Supported

The dashboard helps the stakeholder:

- Monitor overall revenue and order performance.
- Identify pending orders.
- Observe low-stock product information.
- Review operational alerts.
- Understand business trends through charts.

## 4. Project Objectives

The main objectives are:

1. Build a responsive retail operations dashboard.
2. Display important KPIs using reusable components.
3. Visualize retail data using charts.
4. Organize order and inventory information.
5. Provide operational alert management.
6. Support navigation across different dashboard sections.
7. Maintain readable, organized, and reusable code.
8. Validate the application through manual testing and production builds.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type safety |
| Vite | Development server and build tooling |
| React Router | Page navigation |
| Recharts | Data visualization |
| CSS | Styling and responsive layouts |
| LocalStorage | Persisting alert read status |
| Git | Version control |
| GitHub | Source code hosting |

## 6. Application Structure

OpsView contains five main sections.

### 6.1 Dashboard

Displays an overview of retail operations.

Includes:
- Total Revenue
- Total Orders
- Pending Orders
- Low Stock Products
- Revenue chart
- Orders chart
- Category chart
- Recent Orders
- Operational Alerts

### 6.2 Orders

Displays available order information, including order details and order statuses.

The application demonstrates the following order statuses:
- Completed
- Pending
- Cancelled
- Processing

### 6.3 Inventory

Displays product and stock information to help users monitor inventory levels.

### 6.4 Analytics

Provides additional summaries and charts to help users understand retail performance.

### 6.5 Alerts

Displays operational alerts and supports alert management actions.

Available actions include:
- Viewing alerts.
- Filtering alerts by severity.
- Marking alerts as read.
- Resolving alerts.

Alert read status is persisted using browser LocalStorage.

## 7. Functional Requirements

| ID | Requirement | Implementation Status |
|---|---|---|
| FR01 | Display retail KPI cards | Implemented |
| FR02 | Display revenue charts | Implemented |
| FR03 | Display order charts | Implemented |
| FR04 | Display category charts | Implemented |
| FR05 | Display order information and statuses | Implemented |
| FR06 | Display inventory and stock information | Implemented |
| FR07 | Display operational alerts | Implemented |
| FR08 | Support alert severity filtering | Implemented |
| FR09 | Allow alerts to be marked as read | Implemented |
| FR10 | Allow alerts to be resolved | Implemented |
| FR11 | Persist alert read status | Implemented |
| FR12 | Provide navigation between dashboard sections | Implemented |
| FR13 | Support responsive layouts | Implemented |
| FR14 | Organize the interface using reusable components | Implemented |

### Features Not Currently Implemented

The following capabilities are outside the current implementation:

- Order search and advanced order filtering.
- Inventory search and advanced inventory filtering.
- Live backend or database integration.
- User authentication and role-based access.
- Real-time retail data updates.
- Data-entry forms requiring client-side validation.

These capabilities may be considered in future development.

## 8. Project Scope

### 8.1 Included in Scope

- Responsive dashboard interface.
- KPI cards.
- Revenue, order, and category visualizations.
- Order information and statuses.
- Inventory information.
- Operational alerts.
- Alert management actions.
- LocalStorage persistence for alert read status.
- Page navigation.
- Reusable React components.
- Manual testing and production build validation.
- Project documentation and screenshots.

### 8.2 Excluded from Scope

- Backend development.
- Live database integration.
- Real-time data synchronization.
- Authentication and authorization.
- Advanced order and inventory search.
- Advanced order and inventory filtering.
- Production deployment and monitoring.

## 9. Data Requirements

The application uses locally maintained mock retail data.

The data is used to demonstrate:

- Revenue information.
- Order records.
- Product and inventory information.
- Category information.
- Operational alerts.

The current application does not connect to a live REST API or production database.

### Data Limitations

- Displayed values are demonstration data.
- Changes made to live retail records are not supported.
- Data does not automatically synchronize with external systems.
- LocalStorage is used for alert read-state persistence.

## 10. Non-Functional Requirements

### 10.1 Responsiveness

The application should provide a usable interface across desktop, tablet, and mobile screen sizes.

### 10.2 Usability

The dashboard should have clear navigation, readable information, and consistent visual presentation.

### 10.3 Maintainability

The application should use reusable components and an organized project structure.

### 10.4 Performance

The application should use suitable frontend optimization techniques, including lazy loading and production build optimization.

### 10.5 Accessibility

The interface should aim to support accessible navigation, readable content, and appropriate visual contrast.

Comprehensive manual keyboard accessibility validation remains an area for further testing.

## 11. Success Criteria

The project is considered successful when:

1. All five application sections are accessible.
2. KPI cards display the expected demonstration values.
3. Charts display the available retail data.
4. Orders and inventory information are visible.
5. Alert management actions work as expected.
6. Alert read status remains available after refreshing the page.
7. The application works in desktop, tablet, and mobile layouts.
8. The production build completes successfully.
9. Source code and documentation are organized and available in the GitHub repository.

## 12. Validation Approach

The application is evaluated through:

- Manual navigation testing.
- KPI and chart display checks.
- Order and inventory page checks.
- Alert action testing.
- LocalStorage persistence checks.
- Responsive layout checks.
- Production build validation.
- Lighthouse performance and quality audits.

Performance audit scores may vary between test runs depending on browser conditions and the testing environment.

Detailed test observations and results are maintained in `Testing-and-Validation.md`.

## 13. Project Architecture

The application follows a component-based React architecture.

### Main Project Areas

- `src/components/` – Reusable interface components.
- `src/pages/` – Dashboard pages.
- `src/data/` – Local mock retail data.
- `src/` – Application setup, routing, and styles.
- `public/` – Static public assets.
- `docs/` – Project documentation.
- `screenshots/` – Application screenshots.

### Data Flow

1. The application imports local mock data.
2. React components use the data to display KPIs, charts, orders, and inventory.
3. Users navigate between application pages.
4. Alert actions update the relevant alert state.
5. Alert read status is persisted through LocalStorage.

## 14. Known Limitations

The current version is a frontend demonstration rather than a production retail management system.

Known limitations include:

- No live backend or database.
- No authentication.
- No real-time updates.
- No advanced order or inventory search.
- No advanced order or inventory filtering.
- No production data integration.
- Comprehensive keyboard accessibility testing is still required.

## 15. Future Improvements

Possible improvements include:

1. Integrating a backend API and database.
2. Supporting live retail data.
3. Adding order search and filtering.
4. Adding inventory search and filtering.
5. Introducing authentication and user roles.
6. Improving accessibility through comprehensive keyboard testing.
7. Adding automated testing.
8. Implementing production monitoring and deployment.

## 16. Conclusion

OpsView provides a centralized frontend dashboard for viewing retail KPIs, business trends, order information, inventory details, and operational alerts.

The project demonstrates React and TypeScript development, reusable components, data visualization, responsive design, client-side state management, and version control.

The current implementation establishes a foundation that can be extended with backend integration, additional operational capabilities, and more comprehensive testing.