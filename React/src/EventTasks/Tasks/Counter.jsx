import React, { useState } from 'react'

const Counter = () => {

    let [count, setCount] = useState(0);

    let increment = () => {
        setCount(count += 1);
    }

    let decrement = () => {
        if (count > 0) {
            setCount(count -= 1);
        }
    }

    let reset = () => {
        setCount(0);
    }
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-black via-blue-900 to-violet-900">

            <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-80 text-center border border-blue-700">

                <h1 className="text-3xl font-bold text-blue-400 mb-4">
                    Counter
                </h1>

                <p className="text-xl font-semibold text-violet-400 mb-6">
                    Counter : {count}
                </p>

                <div className="flex justify-between gap-3">

                    <button
                        onClick={increment}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition duration-200"
                    >
                        +
                    </button>

                    <button
                        onClick={decrement}
                        className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-2 rounded-lg transition duration-200"
                    >
                        -
                    </button>

                    <button
                        onClick={reset}
                        className="bg-black hover:bg-gray-800 text-white font-semibold px-4 py-2 rounded-lg transition duration-200 border border-violet-600"
                    >
                        Reset
                    </button>

                </div>

            </div>

        </div>
    )
}

export default Counter
