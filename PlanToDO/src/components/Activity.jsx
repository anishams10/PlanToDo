function Activity(props){

    const activityArrlist = props.activityArr;
    const setActivityArrlist = props.setActivityArr;


    function delItem(id){
        
        const newArr = activityArrlist.filter(function(item){
            return item.id !== id
        })
        setActivityArrlist(newArr)
    }

    return(
        <div className="flex justify-between m-1 p-2 border-b-[1px] border-gray-300 ">
            <p>{props.index+1}. {props.activity}</p>
             <button onClick={()=>delItem(props.id)} className="cursor-pointer">
                             <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                stroke="#fb3c3c"
                                width="24"
                                height="24"
                            >
                                <path
                                    d="M10 11V17"
                                    stroke="#fb3c3c"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M14 11V17"
                                    stroke="#fb3c3c"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M4 7H20"
                                    stroke="#fb3c3c"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M6 7H12H18V18C18 19.6569 16.6569 21 15 21H9C7.34315 21 6 19.6569 6 18V7Z"
                                    stroke="#fb3c3c"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z"
                                    stroke="#fb3c3c"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
        </div>
    )
}
export default Activity;