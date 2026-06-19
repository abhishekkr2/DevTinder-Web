import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./conponents/NavBar";
import Login from "./conponents/Login";
import Profile from "./conponents/Profile";
import Body from "./conponents/Body";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Feed from "./conponents/Feed";
import Connnections from"./conponents/Connections";
import Requests from "./conponents/Requests";


function App() {
  return (
    <>
    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
          <Route index element={<Feed />} /> 
            <Route path="/" element={<Feed />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/connections" element={<Connnections />} />
            <Route path="/requests" element={<Requests />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
    </>
  );
}

export default App;
