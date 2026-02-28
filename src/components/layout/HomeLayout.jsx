import { Outlet } from "react-router-dom";
import Navbar from "../common/Navbar/Navbar";
import Footer from "../common/Footer/Footer";

const HomeLayout = () => {
    return (
        <>
            <Navbar />
            <main className="max-w-[1280px] mx-auto p-7">
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default HomeLayout;