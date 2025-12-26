import React from 'react'
import './TableCard.css'

export const TableCard = ({ table }) => {

  const bookingConfirmed = () =>{
    alert('Table is Booked');
  }
  return (
    <div className="table-card">
      <h3 className="table-name">Table Name: {table.tableName}</h3>
      <h3 className="table-type">Table Type: {table.tableType}</h3>
      <button onClick={bookingConfirmed}  className="book-btn">Book Table</button>
    </div>
  )
}
