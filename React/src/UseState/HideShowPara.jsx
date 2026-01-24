import React, { useState } from 'react'

function HideShowPara() {
    let [show, setShow] = useState(true);
    let hide = () => { setShow(!show) };
    return (
        <div>
            <p>HideShowPara</p>
            <button onClick={hide}>Hide</button>
            <p style={{ display: `${show ? 'block' : 'none'}` }}>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Suscipit ducimus dolorum autem dignissimos modi quo nihil est, numquam minus consequuntur.</p>
        </div>

    )
}
export default HideShowPara