'use client'

import React, { useState } from 'react'
import menuData from '../../data/menu.json'

const MenuPage = ({ menu }) => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCategories = selectedCategory === 'all' 
    ? menu.categories 
    : menu.categories.filter(category => category.id === selectedCategory)

  const filteredItems = filteredCategories.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.items.length > 0)

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Our Menu</h1>
        <p>Discover our authentic Bengali flavors</p>
      </div>

      <div className="menu-container">
        <div className="menu-controls">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-filters">
            <button 
              className={selectedCategory === 'all' ? 'active' : ''}
              onClick={() => setSelectedCategory('all')}
            >
              All Items
            </button>
            {menu.categories.map(category => (
              <button
                key={category.id}
                className={selectedCategory === category.id ? 'active' : ''}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.emoji} {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-content">
          {filteredItems.map(category => (
            <div key={category.id} className="menu-category">
              <h2 className="category-title">
                {category.emoji} {category.name}
              </h2>
              <div className="menu-items">
                {category.items.map(item => (
                  <div key={item.id} className="menu-item">
                    <div className="item-info">
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-description">{item.description}</p>
                    </div>
                    <div className="item-price">
                      £{item.price.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          {filteredItems.length === 0 && (
            <div className="no-results">
              <p>No items found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MenuPage
