import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
    console.log(feed);
  const dispatch = useDispatch();

  const getFeed = async () => {
    
  
    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      console.log(res);
      dispatch(addFeed(res?.data));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);


    if(!feed || feed.length <=0) return <h1 className="flex justify-center m-10">You Have Seen All User</h1>

  return (
    feed && (<div className="flex justify-center m-10">
      <UserCard user={feed[0]}/>
    </div>)
  );
  
};
export default Feed;
