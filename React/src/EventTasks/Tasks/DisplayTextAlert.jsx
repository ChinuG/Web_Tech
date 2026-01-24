import React, { useState } from 'react'

const DisplayTextAlert = () => {

    let [show, setShow] = useState("");


    let handleChange = (e) => {
        setShow(e.target.value);
    }

    let handle = (e) => {
        e.preventDefault();
        alert(show);
        setShow("");
    }

    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-black via-blue-900 to-violet-900">

            <form action="" className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-96 text-center border border-blue-700">

                <h1 className="text-3xl font-bold text-blue-400 mb-5">Display On Text Alert</h1>

                <input type="text" onChange={handleChange} value={show} placeholder="Enter text here..." className="w-full px-4 py-2 rounded-lg bg-black text-violet-400 border border-violet-600 focus:outline-none focus:ring-2 focus:ring-blue-600 mb-4" />

                <button onClick={handle} className="w-full bg-blue-600 hover:bg-violet-700 text-white font-semibold py-2 rounded-lg transition duration-200 shadow-md">Submit</button>

            </form>

        </div>
    )
}

export default DisplayTextAlert
