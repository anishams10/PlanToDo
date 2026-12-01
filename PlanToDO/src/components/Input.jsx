import { useState } from "react";

function Input(props) {

    const activityArr = props.activityArr;
    const setActivityArr  = props.setActivityArr;

    const [inputlist, setInputlist] = useState("")
    function handleInput(evt){
        setInputlist(evt.target.value)
    }

    function addActivity(){
        if(inputlist.trim() === ""){
            alert("Please enter your activity")
            return
        }
        const newActivity = {
            id: activityArr.length + 1,
            activity: inputlist
        }
        setActivityArr([...activityArr, newActivity])
        setInputlist("")
    }

  return (
    <div className="flex flex-col gap-4">
        <h1 className='text-3xl font-bold'>Manage Activity</h1>
        <div>
             <input
                
                value={inputlist}
                onChange={handleInput}
                type="text"
                placeholder="Enter your activity"
                className="md:w-xs border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={addActivity} className="w-16 bg-blue-500 border border-blue-500 text-white rounded p-2 hover:bg-blue-600 cursor-pointer">
                Add 
            </button>
        </div>
       
    </div>
  );
}

export default Input;