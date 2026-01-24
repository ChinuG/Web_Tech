import React, { useState } from 'react'

const ChangeColor = () => {

    let [rang, setRang] = useState('#FFFFFF');

    let blue = () => {
        setRang("blue");
    }

    let red = () => {
        setRang("green");
    }

    let black = () => {
        setRang("black");
    }

    return (
        <div
            style={{ background: rang }} className='h-screen flex justify-center items-center transition-all duration-300'>

            <div className="bg-black/70 backdrop-blur-md p-8 rounded-2xl shadow-2xl text-center border border-blue-600">

                <h1 className="text-3xl font-bold text-blue-400 mb-6">Change Color</h1>

                <div className="flex gap-4 justify-center">

                    <button onClick={blue} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition">Blue</button>

                    <button onClick={red} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition"> Green</button>

                    <button onClick={black} className="bg-gray-900 hover:bg-black text-white px-6 py-2 rounded-lg font-semibold transition border border-violet-600" > Black </button>

                </div>

            </div>

        </div>

    )
}

export default ChangeColor
