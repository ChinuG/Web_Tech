import React from 'react'

//! JSX must return only a single element

const JsxRule1 = () => {

    return (
        <div>
            <h1>JsxRule1</h1>
        </div>
        // <div>JsxRule1</div> // 2nd Element not allowed
    )
}

export default JsxRule1