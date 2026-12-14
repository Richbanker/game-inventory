import React from 'react'
import { InventoryList } from './InventoryList'
import { InventoryStats } from './InventoryStats'
import { useInventory } from '../hooks/useInventory'
import { AddItemForm } from './AddItemForm'

export const Inventory: React.FC = () => {
  const { items, stats, handleIncreaseQuantity, handleDecreaseQuantity, handleRemoveItem } = useInventory()

  return (
    <main className="inventory-console">
      <header className="console-header">
        <p className="console-tag">Терминал снаряжения / 01</p>
        <h1 className="header-title">Инвентарь</h1>
        <p className="console-description">Управляйте предметами, количеством и весом своего снаряжения.</p>
      </header>

      <div className="console-grid">
        <div className="console-main">
          <AddItemForm />
          <div className="modern-card p-6">
            <InventoryList
              items={items}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onRemove={handleRemoveItem}
            />
          </div>
        </div>
        <InventoryStats stats={stats} />
      </div>
    </main>
  )
}
