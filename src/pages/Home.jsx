import { Link, useLoaderData } from "react-router-dom";

const Home = () => {
    const users = useLoaderData();
    // console.log(users);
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
                                    <Link to={`/users/${user._id}`} className="btn btn-ghost btn-xs">edit</Link>
                                    <Link to={`/users/${user._id}`} className="btn btn-error btn-xs">delete</Link>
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