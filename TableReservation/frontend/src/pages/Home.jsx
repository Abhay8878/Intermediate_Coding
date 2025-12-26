import React, { useRef } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addTables } from '../store/tableSlice';

const Home = () => {

  const dispatch = useDispatch();

    const dateRef = useRef()
    const timeRef = useRef()
    const tableRef = useRef()

    const handleAvailabilityButton = async(e) => {

      e.preventDefault();  

          try{  
          const tableAvailability ={
            date: dateRef.current.value,
            time: timeRef.current.value,
            table: tableRef.current.value

        }
            const result = await axios.post('http://localhost:5000/api/table-availability', tableAvailability)
            console.log(result.data.data);
            dispatch(addTables(result.data.data))
        }
        catch(err){
            console.log(err);
        }       
    }
    
  return (
    <div className='home-container'>
      <div>
      <h1>Restaurant Table Booking</h1>
      <div>
        <form onSubmit={handleAvailabilityButton}>
         
          <label htmlFor="date">Date:</label>
          <input required type='date' name='date' id='date' ref={dateRef}></input>

          <label htmlFor="time">Time:</label>
          <input required type='time' name='time' id='time' ref={timeRef}></input>

          <label htmlFor="table">Select Table:
            <select required defaultValue={"choose table"} id="table" name="table" ref={tableRef}>
            <option  disabled>choose table</option>
            <option >Window</option>
            <option >Large</option>
            <option >Small</option>
            <option >Rooftop</option>
            </select>
            </label>

            <button type='submit'>Check Availability</button>
        </form>
      </div>
    </div>
    </div>
  )
}

export default Home
