import React from 'react'
import PropsTask1Child from './PropsTask1Child'

const PropsTask1 = () => {
    return (
        <div>
            <h2>Props Task 1 : PropsTask1Child</h2>
            <PropsTask1Child num1={1} num2={2}></PropsTask1Child>
        </div>
    )
}

export default PropsTask1