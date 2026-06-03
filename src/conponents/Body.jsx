import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

const Body = ()=>{
    return (
        <div>
            <NavBar></NavBar>
            <Outlet></Outlet>
        </div>
    )
}
export default Body;