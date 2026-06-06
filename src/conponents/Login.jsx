import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser,removeUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";


const Login = () => {
    const [emailId,setEmaiId]=useState("dhoni@gmail.com");
    const [password,setPassword]=useState("Dhoni@123");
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
            console.log(res.data);
            dispatch(addUser(res.data))
            return navigate("/")
    }
    catch(err){
        setError(err.response.data); 
    }
}

  return (
    <div className="flex justify-center my-10">
      <div className="card bg-primary text-primary-content w-96">
        <div className="card-body">
          <h2 className="card-title flex justify-center">LogIn</h2>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            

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
          <div className="card-actions justify-center m-2">
            <button className="btn" onClick={handlelogin}>LogIn</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
