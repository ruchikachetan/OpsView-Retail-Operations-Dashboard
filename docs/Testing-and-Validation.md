# OpsView – Testing and Validation

## 1. Introduction

This document describes the manual testing and validation performed on the OpsView Retail Operations Dashboard.

The purpose of testing is to verify that the main application pages display correctly and that important user interactions work as expected.

## 2. Testing Environment

- Application: OpsView – Retail Operations Dashboard
- Frontend: React and TypeScript
- Build Tool: Vite
- Browser: Google Chrome
- Testing Type: Manual Functional Testing and Lighthouse Evaluation

## 3. Functional Testing Results

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Dashboard page | KPI cards and dashboard sections should display | All sections displayed correctly | Passed |
| Revenue chart | Revenue data should be visualized | Chart displayed correctly | Passed |
| Orders chart | Order information should be visualized | Chart displayed correctly | Passed |
| Category chart | Category information should be visualized | Chart displayed correctly | Passed |
| Orders page | Order information should be displayed | Page displayed correctly | Passed |
| Inventory page | Product and stock information should be displayed | Page displayed correctly | Passed |
| Analytics page | Analytics summaries and charts should display | Page displayed correctly | Passed |
| Alerts page | Operational alerts should be displayed | Alerts displayed correctly | Passed |
| Mark as Read | Alert read status should update | Read status updated successfully | Passed |
| Alert persistence | Read status should remain after refreshing | Read status persisted after refresh | Passed |

## 4. Navigation Testing

The following application pages were manually checked:

- Dashboard
- Orders
- Inventory
- Analytics
- Alerts

**Result:** All five pages opened and displayed correctly during manual testing.

## 5. Performance Evaluation

Lighthouse was used to evaluate the application.

The following improvements were implemented:

- Lazy loading of application pages.
- Lazy loading of dashboard chart components.
- Separate vendor chunks for React and Recharts.
- Production build optimization.

Lighthouse metrics recorded during one mobile test:

| Metric | Result |
|---|---:|
| First Contentful Paint | 1.9 seconds |
| Largest Contentful Paint | 2.4 seconds |
| Total Blocking Time | 360 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2.3 seconds |

Note: Lighthouse measurements can vary between test runs and testing environments.

## 6. Production Build Verification

The production build was tested using:

```bash
npm run build
```

**Result:** The build completed successfully.

The production preview was also used for performance evaluation.

## 7. Accessibility Evaluation

Lighthouse accessibility evaluation was performed.

A score of 100 was recorded in an earlier Lighthouse test.

Manual keyboard navigation testing remains to be completed.

## 8. Known Limitations

- The application currently uses mock retail data.
- No live backend or database integration is available.
- Responsive layouts require further manual verification across different screen sizes.
- Comprehensive automated testing has not yet been implemented.

## 9. Conclusion

The five main application pages were manually checked and displayed correctly.

Important interactions, including marking alerts as read and retaining their status after refreshing, were verified.

The production build completed successfully, and Lighthouse was used to evaluate application quality and performance.

Further testing can improve confidence in accessibility, responsiveness, and overall reliability.