import { Link, NavLink } from "react-router-dom";
import { useAuthContext } from "../../../context/AuthContext";
import { signOut } from "firebase/auth";
import auth from "../../../firebase/Firebase";

const Navbar = () => {
    const { currentUser } = useAuthContext();

    const hangleLogout = async () => {
        await signOut(auth)
    }

    return (
        <header className="bg-base-300">
            <div className="navbar max-w-[1280px] mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <div>User Management</div>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Item 1</a></li>
                            <li>
                                <a>Parent</a>
                                <ul className="p-2">
                                    <li><a>Submenu 1</a></li>
                                    <li><a>Submenu 2</a></li>
                                </ul>
                            </li>
                            <li><a>Item 3</a></li>
                        </ul>
                    </div>
                    <NavLink to="/" className="btn btn-ghost text-xl font-bold">User Management</NavLink>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><NavLink className="font-medium text-sm" to="/">Home</NavLink></li>
                        <li><NavLink className="font-medium text-sm" to="/users">Users</NavLink></li>
                        {
                            !currentUser?.uid && <li><NavLink className="font-medium text-sm" to="/register">Register</NavLink></li>
                        }
                    </ul>
                </div>
                <div className="navbar-end">
                    {currentUser?.uid && <button className="btn" onClick={hangleLogout}>Log Out</button>}
                    {!currentUser?.uid && <Link className="btn" to="/login">Log In</Link>}
                </div>
            </div>
        </header>
    );
};

export default Navbar;