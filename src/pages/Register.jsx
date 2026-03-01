import { createUserWithEmailAndPassword } from "firebase/auth";
import auth from "../firebase/Firebase";

const Register = () => {

    const hangleRegister = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const userData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            password: formData.get('password')
        }

        try {
            const result = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
            const firebaseUser = result.user;

            const response = await fetch('http://localhost:3000/users/post', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...userData,
                    uid: firebaseUser.uid,
                    createdAt: firebaseUser.metadata.creationTime,
                    lastSignIn: firebaseUser.metadata.lastSignInTime,
                    role: 'user'
                })
            });

            const data = await response.json();
            console.log(data)
        }
        catch (error) {
            console.log(error.message)
        }
    }

    return (
        <div className="max-w-[650px] mx-auto">
            <h1 className="text-3xl font-bold">Register Page</h1>
            <form className="bg-base-200 border-base-300 rounded-box border p-4" onSubmit={hangleRegister}>
                <div>
                    <label className="label">Name</label>
                    <input type="text" className="input w-full" placeholder="Name" name="name" />
                </div>
                <div>
                    <label className="label">Email</label>
                    <input type="email" className="input w-full" placeholder="Email" name="email" />
                </div>
                <div>
                    <label className="label">Phone</label>
                    <input type="tel" className="input w-full" placeholder="phone" name="phone" />
                </div>

                <div>
                    <label className="label">Password</label>
                    <input type="password" className="input w-full" placeholder="Password" name="password" />
                </div>

                <button className="btn btn-neutral mt-4">Login</button>
            </form>
        </div>
    );
};

export default Register;