import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequest } from "../utils/requestSlice";
import { useEffect } from "react";

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const reviewRequest = async(status,_id)=>{
    
    try{
        const res = await axios.post(BASE_URL+"/request/review/"+ status + "/" + _id,
            {},
            {withCredentials:true}
        );
        dispatch(removeRequest(_id));
       
    } catch(err){}
  };
  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/received", {
        withCredentials: true,
      });
      dispatch(addRequests(res.data.data));
    } catch (err) {}
  };
  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return;

  if (requests.length === 0) return <h1>No Request Found</h1>;

  return (
    <div className="text-center my-10">
      <h1 className="font-extrabold text-4xl ">Connections Requests</h1>

      {requests.map((request) => {
        const { firstName, lastName, photoUrl, age, gender, skills, _id } =
          request.fromUserId;

        return (
          <div
            className=" flex justify-between item-center gap-10 mt-10 p-4 rounded-full bg-base-300 w-1/2 mx-auto"
            key={_id}
          >
            <div>
              <img
                alt="photo"
                className="w-20 h-20 rounded-full ml-8"
                src={photoUrl}
              ></img>
            </div>

            <div className="flex flex-col items-center justify-center">
              <h2 className="font-semibold text-3xl text-center ml-8">
                {firstName + " " + lastName}
              </h2>
             </div>
             <div>
                 <button className="btn btn-secondary m-4 h-15 w-25"
                 onClick={()=>reviewRequest("rejected",request._id)}>Reject</button>
                 <button className="btn btn-accent m-4 h-15 w-25"
                 onClick={()=>reviewRequest("accepted",request._id)}>Accept</button>
              </div>
          </div>
        );
      })}
    </div>
  );
};

export default Requests;
