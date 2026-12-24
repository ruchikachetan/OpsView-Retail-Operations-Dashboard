import { ordersData } from '../data/retailData'
import './RecentOrders.css'
import '../components/StatusBadge.css'

function RecentOrders() {
  return (
    <div className="table-card">
      <h3 id="recent-orders-heading">Recent Orders</h3>

      <table aria-label="Recent retail orders">
        <thead>
          <tr>
            <th scope="col">Order ID</th>
            <th scope="col">Customer</th>
            <th scope="col">Amount</th>
            <th scope="col">Status</th>
          </tr>
        </thead>

        <tbody>
  {ordersData.length > 0 ? (
    ordersData.map((order) => (
      <tr key={order.id}>
        <td>{order.id}</td>
        <td>{order.customer}</td>
        <td>₹{order.amount.toLocaleString('en-IN')}</td>
        <td>
          <span className={`status-badge ${order.status.toLowerCase()}`}>
            {order.status}
          </span>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan={4}>No orders available yet.</td>
    </tr>
  )}
</tbody>
      </table>
    </div>
  )
}

export default RecentOrders