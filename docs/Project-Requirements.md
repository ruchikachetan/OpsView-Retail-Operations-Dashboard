# OpsView – Retail Operations Dashboard

## 1. Project Overview

OpsView is a responsive, web-based retail operations dashboard designed to help retail operations managers monitor business performance through key performance indicators (KPIs), charts, tables, filters and operational alerts.

The dashboard brings important operational information, including revenue, orders, inventory levels and business trends, into a centralized interface.

The application will be developed using React, TypeScript and CSS, with Recharts for data visualization. Mock REST data will be used to simulate real-world business information.

## 2. Business Scenario

Consider a retail company that sells electronics, clothing and accessories.

The company's operations manager needs to monitor daily business activities, including sales performance, order statuses, inventory levels and operational problems.

When this information is scattered across different reports, identifying problems and understanding business performance becomes difficult.

OpsView addresses this problem by presenting relevant operational information in one centralized dashboard.

## 3. Problem Statement

Retail operations managers need a convenient and understandable way to monitor business performance and identify operational issues.

The objective of OpsView is to develop an interactive dashboard that displays important business metrics, visualizes trends, provides searchable and filterable records, and highlights operational alerts.

The application will use fictional sample data and simulate data retrieval through mock REST functionality.

## 4. Primary Stakeholder

**Primary Stakeholder:** Retail Operations Manager.

The operations manager uses the dashboard to:

- Monitor revenue and order performance.
- Identify pending and cancelled orders.
- Monitor product stock availability.
- Identify operational problems through alerts.
- Review business trends and make informed decisions.

## 5. Project Objectives

1. Develop a responsive dashboard using reusable React components.
2. Display important business KPIs.
3. Visualize revenue and order trends using charts.
4. Provide searchable and filterable order and inventory tables.
5. Display operational alerts with different severity levels.
6. Implement loading, empty, error and success states.
7. Support keyboard navigation and accessible interactions.
8. Validate user inputs where applicable.
9. Evaluate performance and document testing results.
10. Maintain organized source code and technical documentation.

## 6. Project Data

OpsView will use fictional retail business data.

The sample data will include:

- Revenue records.
- Customer order records.
- Product inventory details.
- Product categories.
- Operational alerts.

No real customer, payment or confidential business information will be used.

## 7. Project Scope

### 7.1 Pages Included

OpsView will contain five main pages:

1. **Dashboard:** Displays business KPIs, revenue charts, order statistics, recent orders and operational alerts.
2. **Orders:** Displays order records with search, status filters, date filters and order details.
3. **Inventory:** Displays product stock information, category filters and stock availability indicators.
4. **Analytics:** Displays revenue trends, monthly comparisons, category-wise sales and order completion rates.
5. **Alerts:** Displays operational alerts with severity levels, read/unread status and resolution actions.

### 7.2 Dashboard Components

The main dashboard will include:

**Sidebar Navigation**
- Dashboard
- Orders
- Inventory
- Analytics
- Alerts
- Settings

**KPI Cards**
- Total Revenue
- Total Orders
- Pending Orders
- Low Stock Products

**Charts**
- Revenue Overview – Line Chart.
- Orders Overview – Bar Chart.
- Sales by Category – Pie Chart.

**Recent Orders Table**
- Order ID
- Customer Name
- Order Amount
- Order Status

**Operational Alerts**
- Low stock warnings.
- Delayed order notifications.
- High cancellation warnings.

## 8. Functional Requirements

| ID | Requirement | Expected Behaviour |
|---|---|---|
| FR01 | Dashboard KPIs | Display business metrics using sample data. |
| FR02 | Revenue Chart | Visualize revenue trends over time. |
| FR03 | Orders Chart | Display order status distribution. |
| FR04 | Category Chart | Show category-wise sales distribution. |
| FR05 | Order Search | Search orders using order ID or customer name. |
| FR06 | Order Filters | Filter orders by status and date. |
| FR07 | Inventory Search | Search products by name or ID. |
| FR08 | Inventory Filters | Filter products by category and stock status. |
| FR09 | Operational Alerts | Display alerts with severity levels. |
| FR10 | Alert Actions | Mark alerts as read or resolved. |
| FR11 | Responsive Layout | Adapt the interface to desktop, tablet and mobile screens. |
| FR12 | Loading and Error States | Display appropriate feedback during data retrieval. |

## 9. Scope Boundaries

### Included
- Frontend dashboard development.
- Mock operational data.
- Interactive charts and tables.
- Search and filtering.
- Responsive design.
- Client-side interactions.
- Accessibility and performance testing.

### Excluded
- Real backend and database.
- Production authentication.
- Actual inventory management.
- Real-time business data.
- Actual customer information.
- Payment processing.

## 10. Expected Outputs

The completed application should provide:

- A centralized business operations dashboard.
- Clear visual representation of business performance.
- Searchable and filterable operational records.
- Visibility into inventory problems and operational alerts.
- A responsive and accessible user interface.

## 11. Sample Dataset

OpsView will use fictional retail business data to simulate real-world operations.

### 11.1 Business Overview

The sample organization sells products across three categories:

- Electronics
- Fashion
- Accessories

### 11.2 Sample KPI Values

| KPI | Sample Value |
|-----|--------------|
| Total Revenue | ₹4,85,000 |
| Total Orders | 1,250 |
| Pending Orders | 85 |
| Low Stock Products | 12 |

These values are illustrative and will be used to demonstrate dashboard functionality.

### 11.3 Sample Orders

| Order ID | Customer | Amount | Status |
|----------|----------|--------|--------|
| ORD001 | Customer A | ₹2,500 | Completed |
| ORD002 | Customer B | ₹1,800 | Pending |
| ORD003 | Customer C | ₹3,200 | Cancelled |
| ORD004 | Customer D | ₹4,500 | Processing |
| ORD005 | Customer E | ₹1,200 | Completed |

### 11.4 Sample Inventory

| Product | Category | Available Stock | Status |
|---------|----------|-----------------|--------|
| Wireless Headphones | Electronics | 45 | In Stock |
| Smart Watch | Electronics | 5 | Low Stock |
| Casual Shoes | Fashion | 20 | In Stock |
| Backpack | Accessories | 0 | Out of Stock |
| Bluetooth Speaker | Electronics | 8 | Low Stock |

### 11.5 Sample Operational Alerts

- Low stock detected for Smart Watch.
- Backpack is out of stock.
- An order has exceeded its expected delivery date.
- Increased order cancellations detected.

All sample records and metrics are fictional.

## 12. Success Metrics and Acceptance Targets

The project will be evaluated using the following criteria:

| Metric | Target |
|--------|--------|
| Production build | Successful |
| Lighthouse Performance | 90 or above |
| Lighthouse Accessibility | 90 or above |
| Lighthouse Best Practices | 90 or above |
| Lighthouse SEO | 90 or above |
| Navigation | All required pages accessible |
| Search and filters | Produce correct results |
| Charts | Display data accurately |
| Responsive layout | Work on desktop, tablet and mobile |
| Error handling | Appropriate error feedback |
| Documentation | Complete and reproducible |

### Validation Approach

- Test navigation between all pages.
- Verify KPI values against sample data.
- Check chart data and displayed totals.
- Test search and filtering with different inputs.
- Test empty and error states.
- Check keyboard navigation.
- Run a production build and Lighthouse audit.

## 13. Technical Architecture

### 13.1 Technology Stack

- **React:** Build reusable UI components and pages.
- **TypeScript:** Improve code reliability through static typing.
- **Vite:** Set up the development environment and production build.
- **CSS:** Create responsive layouts and styling.
- **Recharts:** Display revenue, order, and category charts.
- **React Router:** Navigate between dashboard pages.
- **Mock REST Data:** Simulate API responses using fictional retail data.

### 13.2 Application Structure

The application will follow a reusable component-based structure.

- **Layout:** Sidebar and main content area.
- **Components:** KPI cards, charts, tables, filters, alerts, and status badges.
- **Pages:** Dashboard, Orders, Inventory, Analytics, and Alerts.
- **Data:** Fictional retail data used by the application.
- **Types:** TypeScript interfaces for orders, products, KPIs, and alerts.

### 13.3 Data Flow

1. The application requests mock data.
2. A loading state appears while data is being prepared.
3. The application displays the received data.
4. Search and filters update the displayed information.
5. If data loading fails, an error message is displayed.

### 13.4 Important Design Decisions

- Use mock data instead of a real backend.
- Keep components reusable to avoid repeating code.
- Use a sidebar for navigation between dashboard sections.
- Use charts to make business trends easier to understand.
- Use status badges and alert indicators to highlight important information.
- Design the dashboard for desktop, tablet, and mobile screens.

### 13.5 Limitations

- Data is fictional and not connected to a real retail business.
- No real-time data updates.
- No database or backend integration.
- No actual order or inventory modifications.
- No production authentication system.

### 13.6 Future Improvements

- Connect a real backend and database.
- Add user authentication and role-based access.
- Support real-time data updates.
- Allow exporting reports.
- Add advanced analytics and date-range comparisons.

## 14. Edge Cases and Testing Scenarios

### 14.1 Edge Cases

The application should handle the following situations:

1. **No Orders:** Display a message when no orders match the selected filters.
2. **No Products:** Display an appropriate empty-state message when inventory is empty.
3. **No Search Results:** Inform the user when a search returns no matching records.
4. **Zero Revenue:** Charts and KPI cards should display correctly when revenue is zero.
5. **Out-of-Stock Products:** Clearly identify products with zero available stock.
6. **Loading Failure:** Display an error message if mock data cannot be loaded.
7. **Invalid Filters:** Handle combinations of filters that return no results.
8. **Small Screens:** Ensure tables, charts, and navigation remain usable on mobile devices.

### 14.2 Functional Testing

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Open Dashboard | Dashboard loads successfully |
| TC02 | Navigate between pages | Correct page opens |
| TC03 | View KPI cards | Correct sample values appear |
| TC04 | Search for an order | Matching orders appear |
| TC05 | Filter orders by status | Only matching orders appear |
| TC06 | Search inventory | Matching products appear |
| TC07 | Filter low-stock products | Low-stock products appear |
| TC08 | View charts | Charts display the supplied data |
| TC09 | Open Alerts | Operational alerts appear |
| TC10 | Search with no matches | Empty-state message appears |

### 14.3 Accessibility Testing

- Navigate using the keyboard.
- Ensure interactive elements can receive focus.
- Use clear labels for buttons and input fields.
- Maintain readable text and sufficient color contrast.
- Provide meaningful text for important status indicators.

### 14.4 Responsive Testing

Test the application at three screen sizes:

- Desktop
- Tablet
- Mobile

Check that the sidebar, KPI cards, charts, filters, and tables remain usable.

### 14.5 Build and Performance Testing

- Run the production build using `npm run build`.
- Check the browser console for errors.
- Run a Lighthouse audit.
- Verify that all five pages work correctly after the production build.