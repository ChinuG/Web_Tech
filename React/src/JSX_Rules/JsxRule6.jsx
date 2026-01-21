import React from 'react'

// - JSX-expression creates an environment within jsx for writing JavaScript.
// - We can use variables,
// - We can write ternary operator,
// - Higher Order Function (that can return something),
// - We can write inline style object,
// - Can create functions inside jsx-expression.


const JsxRule6 = () => {
    let name = "Tony Stark";
    // let who = "Iron Man";
    return (
        <div>
            <h1 style={{ background: 'red' }}>My Name is : {name}, and I'm {name == "Tony Stark" ? "Iron Man🤏😎" : "I am Groot🌴"} </h1>
            <button onClick={() => { }}>Click</button>
        </div>
    )
}

export default JsxRule6