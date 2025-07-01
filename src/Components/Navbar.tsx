import { NavLink } from "react-router";
import { ModeToggle } from "./ToggleMode";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-4">
      <img src='/logo.png' alt='' className="w-40" />
      <div className=" flex gap-4 items-center">
        <NavLink to="/">Task</NavLink>
        <NavLink to="/users">Users</NavLink>
        <div>
          <ModeToggle/>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
