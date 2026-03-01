import { Link, useLoaderData, useNavigate, useRevalidator } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { useEffect } from "react";

const Home = () => {
    const users = useLoaderData();

    // console.log(users);
    const { currentUser, loading } = useAuthContext();
    const navigate = useNavigate();
    const { revalidate } = useRevalidator();

    useEffect(() => {
        if (!currentUser && !loading) {
            navigate('/login')
        }
    }, [currentUser, navigate, loading])

    const handleDelete = async (id) => {
        console.log(id)
        try {
            await fetch(`http://localhost:3000/users/delete/${id}`, {
                method: 'DELETE'
            })
                .then(res => res.json())
                .then(data => console.log(data))
        }
        catch (error) {
            console.log(error.message)
        }
        revalidate();
    }

    if (users == 0) {
        return <h1>No users found</h1>
    }

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Role</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src="https://i.ibb.co.com/bgm1GTDx/icon-7797704-640.png"
                                                    alt="Avatar Tailwind CSS Component" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{user.name}</div>
                                            <div className="text-sm opacity-50">{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span className="badge badge-ghost badge-sm">{user.role}</span>
                                </td>
                                <td>{user.phone}</td>
                                <th>
                                    <Link to={`/users/${user._id}`} className="btn btn-ghost btn-xs">view</Link>
                                    <button className="btn btn-ghost btn-xs">edit</button>
                                    <button onClick={() => handleDelete(user._id)} className="btn btn-error btn-xs">delete</button>
                                </th>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Home;