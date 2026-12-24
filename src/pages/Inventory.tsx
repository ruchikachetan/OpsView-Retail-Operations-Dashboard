import { useState } from 'react'
import { productsData } from '../data/retailData'
import '../components/StatusBadge.css'
import './Inventory.css'
import '../components/PageHeading.css'
import '../components/Filters.css'

function Inventory() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [stockFilter, setStockFilter] = useState('All')

  const filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      categoryFilter === 'All' || product.category === categoryFilter

    const matchesStock =
      stockFilter === 'All' || product.status === stockFilter

    return matchesSearch && matchesCategory && matchesStock
  })

  return (
    <div className="inventory-page">
      <div className="page-heading">
        <h2>Inventory Management</h2>
        <p>Monitor product availability and stock levels.</p>
      </div>

      <div className="filters">
        <input
          type="text"
          aria-label="Search products by name"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          aria-label="Filter products by category"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select
          aria-label="Filter products by stock status"
          value={stockFilter}
          onChange={(event) => setStockFilter(event.target.value)}
        >
          <option value="All">All Stock Status</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>

      <div className="table-card">
        <table aria-label="Inventory products">
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Available Stock</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.stock}</td>
                  <td>
                    <span
                      className={`status-badge ${product.status
                        .toLowerCase()
                        .replaceAll(' ', '-')}`}
                    >
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>No matching products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Inventory