import React from 'react'
import PropsTask1ChildKaChild from './PropsTask1ChildKaChild';

const PropsTask1Child = (props) => {
    //  (num1, num2 = 0)
    console.log(props);
    console.log(props.num1);
    console.log(props.num2);

    return (
        <div>
            <h3>Props Task 1 : PropsTask1ChildKaChild</h3>
            <PropsTask1ChildKaChild props={props} num3={99}></PropsTask1ChildKaChild>
        </div>
    )
}

export default PropsTask1Child