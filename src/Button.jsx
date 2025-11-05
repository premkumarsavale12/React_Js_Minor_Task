import React, { useState } from 'react'
import './Button.css'
const Button = () => {
    const [data, setData] = useState(0);


    const Incre = () => {

        setData(data + 1);

    }

    const Decre = () => {
        if (data == 0) {
            alert(" 0 is not be Descread...")
        }
        else {
            setData(data - 1)
        }

    }
    return (
        <>
            <div className="Container">

                <h1>{data}</h1>
                <button onClick={Incre} className='btn'> Increment </button>

                <button onClick={Decre} className='btn'> Decrement </button>

            </div>
        </>
    )
}

export default Button