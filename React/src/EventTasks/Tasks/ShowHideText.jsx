import React, { useState } from 'react'

const ShowHideText = () => {

    let [show, setShow] = useState(true);

    let click = () => {

        setShow(!show);
    }

    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-black via-blue-900 to-violet-900">

            <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-[420px] text-center border border-blue-700">

                <h1 className="text-3xl font-bold text-blue-400 mb-4">
                    Show and Hide Text
                </h1>

                <h1
                    style={{ display: show ? "block" : "none" }}
                    className="text-lg font-semibold text-violet-400 mb-6"
                >
                    <img src="https://www.magicalquote.com/wp-content/uploads/2021/03/Youre-not-the-only-one-cursed-with-knowledge.jpg" alt="" />
                    "You're not the only one cursed with knowledge"
                </h1>

                <button
                    onClick={click}
                    className="bg-blue-600 hover:bg-violet-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-200 shadow-md"
                >
                    Show
                </button>

            </div>

        </div>
    )
}

export default ShowHideText
