import type { KPI, Order, Product, Alert } from '../types'

// 1. Dashboard KPI data
export const kpiData: KPI[] = [
  {
    title: 'Total Revenue',
    value: '₹4,85,000',
    change: '+12.5%',
    trend: 'up',
  },
  {
    title: 'Total Orders',
    value: 1250,
    change: '+8.2%',
    trend: 'up',
  },
  {
    title: 'Pending Orders',
    value: 85,
    change: '-3.4%',
    trend: 'down',
  },
  {
    title: 'Low Stock Products',
    value: 12,
    change: '+2',
    trend: 'up',
  },
]

// 2. Recent orders
export const ordersData: Order[] = [
  { id: 'ORD001', customer: 'Customer A', amount: 2500, status: 'Completed' },
  { id: 'ORD002', customer: 'Customer B', amount: 1800, status: 'Pending' },
  { id: 'ORD003', customer: 'Customer C', amount: 3200, status: 'Cancelled' },
  { id: 'ORD004', customer: 'Customer D', amount: 4500, status: 'Processing' },
  { id: 'ORD005', customer: 'Customer E', amount: 1200, status: 'Completed' },
]

// 3. Inventory products
export const productsData: Product[] = [
  { id: 'P001', name: 'Wireless Headphones', category: 'Electronics', stock: 45, status: 'In Stock' },
  { id: 'P002', name: 'Smart Watch', category: 'Electronics', stock: 5, status: 'Low Stock' },
  { id: 'P003', name: 'Casual Shoes', category: 'Fashion', stock: 20, status: 'In Stock' },
  { id: 'P004', name: 'Backpack', category: 'Accessories', stock: 0, status: 'Out of Stock' },
  { id: 'P005', name: 'Bluetooth Speaker', category: 'Electronics', stock: 8, status: 'Low Stock' },
]

// 4. Monthly revenue chart data
export const revenueData = [
  { month: 'Jan', revenue: 30000 },
  { month: 'Feb', revenue: 42000 },
  { month: 'Mar', revenue: 38000 },
  { month: 'Apr', revenue: 55000 },
  { month: 'May', revenue: 48000 },
  { month: 'Jun', revenue: 65000 },
]

// 5. Category sales chart data
export const categoryData = [
  { category: 'Electronics', sales: 45000 },
  { category: 'Fashion', sales: 30000 },
  { category: 'Accessories', sales: 20000 },
]

// 6. Operational alerts
export const alertsData: Alert[] = [
  {
    id: 'A001',
    message: 'Smart Watch stock is running low.',
    severity: 'Medium',
    isRead: false,
  },
  {
    id: 'A002',
    message: 'Backpack is out of stock.',
    severity: 'High',
    isRead: false,
  },
  {
    id: 'A003',
    message: 'An order has been delayed.',
    severity: 'High',
    isRead: true,
  },
  {
    id: 'A004',
    message: 'Order cancellations have increased.',
    severity: 'Low',
    isRead: false,
  },
]