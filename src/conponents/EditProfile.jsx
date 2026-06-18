import { useState } from "react";
import UserCard from "./UserCard";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import axios from "axios";

const EditProfile = ({ user }) => {
  const [firstName, setfirstName] = useState(user.firstName);
  const [lastName, setlastName] = useState(user.lastName);
  const [age, setage] = useState(user.age);
  const[photoUrl,setphotoUrl]=useState(user.photoUrl);
  const [gender, setgender] = useState(user.gender);
  const [skills, setskills] = useState(user.skills);
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [showtoast,setshowtoast]= useState(false);

  const saveProfile = async () => {
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, age, gender, skills, photoUrl },
        { withCredentials: true },
      );
      dispatch(addUser(res?.data?.data));

      setshowtoast(true);
      const i = setTimeout(() => {
        setshowtoast(false);
      }, 3000);

    } catch (err) {
      setError(err.response.data);
    }
  };
  return (<>
    <div className="flex justify-center my-10">
      <div className="flex justify-center mx-10 ">
        <div className="card bg-primary text-primary-content w-96">
          <div className="card-body">
            <h2 className="card-title flex justify-center">Edit Profile</h2>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mt-5">
             
              <label className="label ">photoUrl</label>
                    <input type="text" className="input" value={photoUrl} 
                    onChange={(e)=>setphotoUrl(e.target.value)} />

              <label className="label">First Name</label>
              <input
                type="email"
                className="input"
                value={firstName}
                onChange={(e) => setfirstName(e.target.value)}
              />

              <label className="label ">Last Name</label>
              <input
                type="text"
                className="input"
                value={lastName}
                onChange={(e) => setlastName(e.target.value)}
              />

              <label className="label ">Age</label>
              <input
                type="number"
                className="input"
                value={age}
                onChange={(e) => setage(e.target.value)}
              />

              <label className="label ">Gender</label>
              <input
                type="text"
                className="input"
                value={gender}
                onChange={(e) => setgender(e.target.value)}
              />

              <label className="label">Skills/About</label>
              <textarea
                type="text"
                className="textarea h-18 w-full resize-none"
                value={skills}
                onChange={(e) => setskills(e.target.value)}
              />
            </fieldset>
            <p className="text-500">{error}</p>
            <div className="card-actions justify-center m-2">
              <button className="btn" onClick={saveProfile}>
                Save Profile
              </button>
            </div>
          </div>
        </div>
      </div>
      <UserCard user={{ firstName, lastName, age, gender, skills,photoUrl }} />
    </div>
    {showtoast && (
        <div className="toast toast-top toast-center">
  <div className="alert alert-success">
    <span>Profile Updated Successfully.</span>
  </div>
</div>)}
</>
  );
};
export default EditProfile;
