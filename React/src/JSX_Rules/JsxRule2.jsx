import React from 'react'

//! The attribute names with more that one words should follow camel casing.
//! Attribute names replacements like
// e.g. class => className
// e.g. for => htmlfor

const JsxRule2 = () => {
    return (
        <div>
            <h1>JsxRule2</h1>
            <p className='myPara'>Hello</p>
            <label htmlFor=""></label>
        </div>
    )
}

export default JsxRule2