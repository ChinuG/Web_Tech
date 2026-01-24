import React from 'react'
import PropsTask1ChildkaChildKaChild from './PropsTask1ChildkaChildKaChild';

const PropsTask1ChildKaChild = ({ props, num3 }) => {
    console.log(props.num1);
    console.log(props.num2);
    console.log(props.num3);


    return (
        <div>
            <h4>Props Task 1 : PropsTask1ChildkaChildKaChild</h4>
            <PropsTask1ChildkaChildKaChild props={props} num4={999}></PropsTask1ChildkaChildKaChild>
        </div>
    )
}

export default PropsTask1ChildKaChild