import { use, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login(props) {

    const users = props.users;
    const navigate = useNavigate();
    const [eusername, setEusername] = useState("")
    const [epassword, setEpassword] = useState("")
    const [ruser, setRuser] = useState(true)


    function handleUsernameChange(evt) {
        setEusername(evt.target.value)
    }

    function handlePasswordChange(evt) {
        setEpassword(evt.target.value)
    }

    //Checking user credentials
    function checkuser(e){
        e.preventDefault();
        console.log(users)
        var userFound = false

        users.forEach(function(item){
            
            if(item.username === eusername && item.password === epassword){
                console.log("Login successful")
                userFound = true
                navigate('/App', {state: {user:eusername}})     
            }
        })

        if(userFound === false){
                console.log("Login failed")
                setRuser(false)
                alert("Invalid username or password. Please try again or sign up to create an account.")
            }   
        
    }

    return (
        <div 
        className='bg-white flex flex-col md:p-10 py-22 gap-6 md:m-20 m-10 justify-start items-center rounded-lg shadow-lg h-[60vh]'
        >
            <h1 className="font-bold text-3xl underline">
                Login
            </h1>

            {ruser ? <p className='text-center'>Welcome back! Please login to your account.</p> : <p className='text-red-500'>Please sign up to create an account.</p>}

           
            
            <form className="flex flex-col gap-4">
                <input
                    onChange={handleUsernameChange}
                    type="text" placeholder="Username"
                    className="md:w-xs border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input 
                    onChange={handlePasswordChange}
                    type="password" placeholder="Password" 
                    className="md:w-xs border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
                <button type="submit" 
                    onClick={checkuser}
                    className=" px-8 py-2 bg-violet-600 text-white rounded-md cursor-pointer">
                        Login
                </button>
                <p>Don't have an account? <Link to="/signup" className="text-blue-500 hover:underline"> Signup</Link></p>
            </form>
        </div>
    );
}

export default Login;