import {Link, useNavigate} from 'react-router-dom';
import { use, useState } from 'react';

function SignUp(props) {

    const users = props.users;
    const setusers = props.setusers;
    const navigate = useNavigate();

    const [eusername, setEusername] = useState("")
    const [epassword, setEpassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    function handleUsernameChange(evt) {
        setEusername(evt.target.value)
    }

    function handlePasswordChange(evt) {
        setEpassword(evt.target.value)
    }

    function handleConfirmPasswordChange(evt) {
        setConfirmPassword(evt.target.value)
    }

    function handleSubmit(evt) {
        evt.preventDefault();
        if (epassword !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        setusers([...users, {username: eusername, password: epassword}])
        navigate("/")
        
    }

  return (
    <div 
       className='bg-white flex flex-col md:p-10 py-22 gap-6 md:m-20 m-10 justify-start items-center rounded-lg shadow-lg h-[70vh]'>
      
      <h1 className="font-bold text-3xl underline">Sign Up</h1>
      <p>Create a new account</p>
      
      <form className="flex flex-col gap-4"> 
        <input
         onChange={handleUsernameChange}
         type="text" placeholder="Enter Username" 
         className="md:w-xs border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />

        <input type="password" 
                onChange={handlePasswordChange}
                placeholder="Enter Password" 
                className="md:w-xs border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
        
        <input type="password" 
            onChange={handleConfirmPasswordChange}
            placeholder="Confirm Password" 
            className="md:w-xs border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />

        <button type="submit" 
            onClick={handleSubmit}
            className=" px-8 py-2 bg-violet-600 text-white rounded-md cursor-pointer"
        >
            Sign Up
        </button>

        <p>Already have an account? <Link to="/" className="text-blue-500 hover:underline">Login</Link></p>
      </form>
    </div>
  );
}

export default SignUp;