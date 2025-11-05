import React, { useEffect, useState } from 'react'
import './Fetch.css'
const Fetch = () => {
    const [data, setData] = useState([]);

    const getData = async () => {
        try {
            const data = await fetch("https://jsonplaceholder.typicode.com/posts");
            const response = await data.json();
            console.log(response);
            setData(response);

        }
        catch (err) {
            console.log(err)
        }


    }
    useEffect(() => {
        getData();

    }, [])
    return (
        <>
            <h1> This IS Fetch api task...</h1>
            {/* {
                data.length ?
                    (
                        data.map((curVal) => (
                            <div key={curVal.id} className='crud'>
                                <h3>{curVal.title}</h3>
                                <p>{curVal.body}</p>
                            </div>
                        ))

                    ) :
                    (
                        <td> data not Found</td>
                    )
            } */}


            {
                data.length ? (

                    (() => {

                        const elements = [];

                        data.forEach((curVal) => {

                            elements.push(
                                <div key={curVal.id} className='crud'>

                                    <h3>{curVal.title}</h3>

                                    <p>{curVal.body}</p>

                                </div>
                            );
                        });

                        return elements;

                    })()
                ) : (
                    <td>data not Found</td>
                )
            }

        </>
    )
}

export default Fetch