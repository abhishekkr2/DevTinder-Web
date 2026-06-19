import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connection);
  const dispatch = useDispatch();
  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

      dispatch(addConnections(res.data.data));
    } catch (err) {}
  };
  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return;

  if (connections.length === 0) return <h1>No Connection Found</h1>;

  return (
    <div className="text-center my-10">
      <h1 className="font-extrabold text-4xl">Connections</h1>

      {connections.map((connection) => {
        const { firstName, lastName, photoUrl, age, gender, skills ,_id} =
          connection;

        return (
          <div className=" flex gap-10 m-4 p-4 rounded-full bg-base-300 w-1/3 justify-center mx-auto"
          key={_id}>
            <div>
              <img
                alt="photo"
                className="w-20 h-20 rounded-full mr-5"
                src={photoUrl}
              ></img>
            </div>

            <div className="flex flex-col items-center justify-center">
              <h2 className="font-semibold text-3xl text-center mb-4">
                {firstName + " " + lastName}
              </h2>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Connections;
