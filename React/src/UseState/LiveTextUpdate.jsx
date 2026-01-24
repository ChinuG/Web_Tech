import React, { useState } from 'react'

function LiveTextUpdate() {
    let [text, setText] = useState('');

    return (
        <div>
            <h1>LiveTextUpdate</h1>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
            <p>{text}</p>
        </div>
    )
}

export default LiveTextUpdate