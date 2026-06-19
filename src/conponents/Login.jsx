import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser,removeUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";


const Login = () => {
    const [emailId,setEmaiId]=useState("");
    const [password,setPassword]=useState("");
    const [FirstName,setFirstName]=useState("");
    const [LastName,setLastName]=useState("");
    const [isLoginForm,setIsLoginForm]=useState(true);
    const [error,setError]=useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handlelogin = async()=>{
        try{
            const res = await axios.post(
              BASE_URL + "/Login",{
                emailID : emailId,
                password},
             {withCredentials : true}
            );
  
            dispatch(addUser(res.data))
            return navigate("/")
    }
    catch(err){
        setError(err.response.data); 
    }
}
  const handlesignup = async()=>{
    try{
      const res = await axios.post(
        BASE_URL+"/signup",
        { firstName: FirstName, lastName: LastName, emailID: emailId, password, },
        {withCredentials:true},
      );
      dispatch(addUser(res.data.data));
      return navigate("/profile"); 
    }catch(err){}

  }

  return (
    <div className="flex justify-center my-10">
      <div className="card bg-primary text-primary-content w-96">
        <div className="card-body">
          <h2 className="card-title flex justify-center">{isLoginForm? "Login":"Sign Up"}</h2>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            
            {!isLoginForm && 
            <>
            <label className="label">FirstName</label>
            <input type="text" className="input"
             placeholder="FirstName" value={FirstName}
             onChange={(e)=>setFirstName(e.target.value)} />

              <label className="label">LastName</label>
            <input type="LastName" className="input"
             placeholder="LastName" value={LastName}
             onChange={(e)=>setLastName(e.target.value)} /></>}
            

            <label className="label">Email</label>
            <input type="email" className="input"
             placeholder="Email" value={emailId}
             onChange={(e)=>setEmaiId(e.target.value)} />

            <label className="label ">Password</label>
            <input type="password" className="input" 
            placeholder="Password" value={password}
             onChange={(e)=>setPassword(e.target.value)} />
             
          </fieldset>
            <p className="text-500">{error}</p>
          <div className="card-actions justify-center mt-5">
            <button className="btn" onClick={isLoginForm? handlelogin:handlesignup}>{isLoginForm? "Login":"Sign Up"}</button>
          </div>
        </div>
        <p className=" flex justify-center mb-5 cursor-pointer" onClick={()=>setIsLoginForm((value)=>!value)}>
          {isLoginForm? "New User? Sign Up!! " : "Existing User? Login Here"}
         </p>
      </div>
    </div>
  );
};
export default Login;
