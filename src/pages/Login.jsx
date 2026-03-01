import { signInWithEmailAndPassword } from "firebase/auth";
import auth from "../firebase/Firebase";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { useEffect } from "react";

const Login = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuthContext();

    useEffect(() => {
        if (currentUser?.uid) {
            navigate('/')
        }
    }, [currentUser, navigate])

    const handleLogin = e => {
        e.preventDefault();
        const formData = new FormData(e.target);

        signInWithEmailAndPassword(auth, formData.get('email'), formData.get('password'))
            .catch(error => {
                console.log(error.message)
            })
    }

    return (
        <div className="max-w-[650px] mx-auto">
            <h1 className="text-3xl font-bold">Login Page</h1>
            <form className="bg-base-200 border-base-300 rounded-box border p-4" onSubmit={handleLogin}>
                <div>
                    <label className="label">Email</label>
                    <input type="email" className="input w-full" placeholder="Email" name="email" />
                </div>
                <div>
                    <label className="label">Password</label>
                    <input type="password" className="input w-full" placeholder="Password" name="password" />
                </div>

                <button className="btn btn-neutral mt-4">Login</button>
            </form>
            <div className="py-5">
                {/* Google */}
                <button className="btn bg-white text-black border-[#e5e5e5]">
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Login;