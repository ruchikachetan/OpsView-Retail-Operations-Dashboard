# OpsView – Testing and Validation

## 1. Introduction

This document describes the manual testing and validation performed on the OpsView Retail Operations Dashboard.

The purpose of testing is to verify that the main application pages display correctly, important user interactions work as expected, and the application performs reliably during normal usage.

## 2. Testing Environment

- Application: OpsView – Retail Operations Dashboard
- Frontend: React and TypeScript
- Build Tool: Vite
- Browser: Google Chrome
- Testing Type: Manual Functional Testing, Responsive Testing, Production Build Verification, and Lighthouse Evaluation

## 3. Functional Testing Results

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Dashboard page | KPI cards and dashboard sections should display | All sections displayed correctly | Passed |
| Revenue chart | Revenue data should be visualized | Chart displayed correctly | Passed |
| Orders chart | Order information should be visualized | Chart displayed correctly | Passed |
| Category chart | Category information should be visualized | Chart displayed correctly | Passed |
| Orders page | Order information and statuses should be displayed | Page displayed correctly | Passed |
| Inventory page | Product and stock information should be displayed | Page displayed correctly | Passed |
| Analytics page | Analytics summaries and charts should display | Page displayed correctly | Passed |
| Alerts page | Operational alerts should be displayed | Alerts displayed correctly | Passed |
| Mark as Read | Alert read status should update | Read status updated successfully | Passed |
| Alert persistence | Read status should remain after refreshing | Read status persisted after refresh | Passed |
| Resolve Alert | Alert should be marked as resolved | Alert resolved successfully and confirmation message displayed | Passed |

## 4. Navigation Testing

The following application pages were manually checked:

- Dashboard
- Orders
- Inventory
- Analytics
- Alerts

**Result:** All five pages opened and displayed correctly during manual testing.

## 5. Responsive Testing

The application layout was checked using Google Chrome Developer Tools.

The following screen previews were tested:

- Desktop
- Tablet
- Mobile

The following interface elements were checked:

- Sidebar navigation
- KPI cards
- Charts
- Tables
- Main dashboard layout

**Result:** The application displayed correctly in the tested desktop, tablet, and mobile previews.

Note: Testing across additional physical devices and screen sizes may provide further confidence.

## 6. Performance Evaluation

Lighthouse was used to evaluate the application.

The following improvements were implemented:

- Lazy loading of application pages.
- Lazy loading of dashboard chart components.
- Separate vendor chunks for React and Recharts.
- Production build optimization.

### Lighthouse Metrics

The following metrics were recorded during one mobile Lighthouse test:

| Metric | Result |
|---|---:|
| First Contentful Paint | 1.9 seconds |
| Largest Contentful Paint | 2.4 seconds |
| Total Blocking Time | 360 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2.3 seconds |

**Note:** Lighthouse measurements can vary between test runs depending on browser conditions, device emulation, and testing environment.

## 7. Accessibility Evaluation

Lighthouse accessibility evaluation was performed.

A score of 100 was recorded during an earlier Lighthouse test.

However, comprehensive manual keyboard navigation testing has not yet been completed.

Further keyboard accessibility checks are recommended.

## 8. Production Build Verification

The production build was tested using:

```bash
npm run build
```

**Result:** The build completed successfully without TypeScript or Vite build errors.

The production preview was also used for performance evaluation.

## 9. Known Limitations

- The application currently uses local mock retail data.
- No live backend or database integration is available.
- No real-time data synchronization is implemented.
- Comprehensive automated testing has not yet been implemented.
- Manual keyboard navigation testing remains pending.
- Responsive testing has been performed using browser device previews rather than a full range of physical devices.

## 10. Conclusion

The five main application pages were manually checked and displayed correctly.

Important interactions, including marking alerts as read, resolving alerts, and retaining read status after refreshing, were verified.

Responsive layouts were checked using Chrome Developer Tools for desktop, tablet, and mobile previews.

The production build completed successfully, and Lighthouse was used to evaluate application quality and performance.

Further testing, particularly keyboard accessibility and automated testing, can improve confidence in the application's overall reliability.