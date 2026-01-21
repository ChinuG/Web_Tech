import React, { Fragment } from 'react'

// We use React.Fragment to avoid extra node in DOM.
// 

const JsxRule3 = () => {
    return (
        <React.Fragment>  OR
            <Fragment>    OR
                <>
                    <h1>JsxRule3</h1>
                </>
            </Fragment>
        </React.Fragment>

    )
}

export default JsxRule3