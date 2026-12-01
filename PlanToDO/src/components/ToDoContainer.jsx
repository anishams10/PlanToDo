import { useState } from "react";
import Input from "./Input";
import ToDoList from "./ToDolist";

function ToDoContainer(){


    const [activityArr, setActivityArr] = useState([
        {
            id:1, activity:"Getup at 8:00AM"
        },
        {
            id:2, activity:"Brush your teeth"
        }
    ])
    

    return(
        <div className='grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6'>
            
            <Input activityArr={activityArr} setActivityArr={setActivityArr} />
            <ToDoList activityArr={activityArr} setActivityArr={setActivityArr} />

        </div>
    )
}

export default ToDoContainer;