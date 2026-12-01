import { useState } from "react";
import Activity from "./Activity";

function ToDoList(props){


    const activityArr = props.activityArr;
    const setActivityArr  = props.setActivityArr;
    

    return(
        <div className="bg-purple-100 p-5 rounded-md">
            <h1 className='text-2xl font-bold mb-2'>Today's Activity</h1>
            
            {activityArr.length === 0 && <p className="text-red-950">Activity not yet added</p>}
            {
                activityArr.map(function(item,index){
                    return (
                      <div>
                        <Activity activity={item.activity} index={index} id={item.id} activityArr={activityArr} setActivityArr={setActivityArr} />
                        
                      </div>
                    )
                })
            }

        </div>
    )
}

export default ToDoList;