import { useDispatch, useSelector } from "react-redux";
import { data, Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";
import axios from "axios";

const NavBar = () => {
  const user = useSelector((store)=>store.user)

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlelogout = async ()=>{
    try{
      const res =await axios.post(BASE_URL + "/Logout",
         {},
        {withCredentials:true});

       dispatch(removeUser());
       return navigate("/Login");
      
    }
    catch(err){

    }
  }

    return (
    <>
     <div className="navbar bg-secondary shadow-sm ">
  <div className="flex-1">
    <Link to = "/" className="btn btn-ghost text-xl bg-base-100">DevTinder</Link>
  </div>
  <div className="flex gap-2" >
   
    {user && (
      <div className="dropdown dropdown-end mx-5 flex">
      <p className="flex items-center px-4">Welcome {user.firstName}</p>
     
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="user.firstName"
              src={user.photoUrl || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}/>
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <Link to = "/profile" className="justify-between">
            Profile
            <span className="badge">New</span>
          </Link>
        </li>
        <li>
          <Link to="/connections">Connections</Link>
        </li>
        <li>
          <Link to="/requests">Pending Request</Link>
        </li>
        
        <li><a onClick={handlelogout}>Logout</a></li>
      </ul>
    </div>)}
  </div>
</div>
    </>
  )
}
export default NavBar;