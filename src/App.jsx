import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./conponents/NavBar";
import Login from "./conponents/Login";
import Profile from "./conponents/Profile";
import Body from "./conponents/Body";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Feed from "./conponents/Feed";


function App() {
  return (
    <>
    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/" element={<Feed />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
    </>
  );
}

export default App;
