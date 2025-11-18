import React from 'react'
import { useState } from 'react'
import './Colorselect.css'

const Colorselect = () => {
    const [colorr, setcolor] = useState("")
    
    const handlecolor = (col)=> {
        setcolor(col.target.id)
    }
    return (
        <div className='color' style={{ backgroundColor: colorr || "white", height: "1100px" }}>
            <div className='heading'><h1>Welcome to color selector app</h1>
                <h2>Please select the color</h2>
            </div> 
            {colorr && (<h2>You selected: {colorr}</h2>)}
            <div className='Btn' ><button id='blue' onClick={handlecolor} >Blue</button>
                <button id='green' onClick={handlecolor}>Green</button>
                <button id='yellow' onClick={handlecolor}>Yellow</button>
            </div>
           
           
        </div>
    )
}

export default Colorselect
