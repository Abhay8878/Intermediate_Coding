import React from 'react'
import { useSelector } from 'react-redux'
import { TableCard } from '../components/TableCard'
import './Tables.css'

export const Tables = () => {
  const tables = useSelector((state) => state.tables)


  return (
    <div className="tables-container">
      {tables.map((t) => 
        <TableCard key={t.tableId} table={t} />
      )}
    </div>
  )
}
