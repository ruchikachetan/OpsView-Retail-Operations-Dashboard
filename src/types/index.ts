export interface KPI {
  title: string
  value: string | number
  change: string
  trend: 'up' | 'down'
}

export interface Order {
  id: string
  customer: string
  amount: number
  status: 'Completed' | 'Pending' | 'Cancelled' | 'Processing'
}

export interface Product {
  id: string
  name: string
  category: string
  stock: number
  status: 'In Stock' | 'Low Stock' | 'Out of Stock'
}

export interface Alert {
  id: string
  message: string
  severity: 'High' | 'Medium' | 'Low'
  isRead: boolean
}

export interface Alert {
  id: string
  message: string
  severity: 'High' | 'Medium' | 'Low'
  isRead: boolean
  isResolved?: boolean
}