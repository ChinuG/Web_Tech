import React, { use, useState } from 'react'

const InputChangeTracker = () => {

    let [live, setLive] = useState("");

    let display = (e) => {
        setLive(e.target.value);
    }

    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-black via-blue-900 to-violet-900">

            <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-96 text-center border border-blue-700">

                <h1 className="text-3xl font-bold text-blue-400 mb-5">
                    InputChangeTracker
                </h1>

                <input
                    type="text"
                    onChange={display}
                    placeholder="Type something..."
                    className="w-full px-4 py-2 rounded-lg bg-black text-violet-400 border border-violet-600 focus:outline-none focus:ring-2 focus:ring-blue-600 mb-4"
                />

                <p className="text-lg font-semibold text-blue-300 break-words">
                    {live}
                </p>

            </div>

        </div>
    )
}

export default InputChangeTracker
