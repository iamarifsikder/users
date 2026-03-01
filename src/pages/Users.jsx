import { useLoaderData } from "react-router-dom";

const Users = () => {
    const user = useLoaderData();
    return (
        <div className="card w-96 bg-base-100 shadow-xl">
            <div className="card-body">
                <h2 className="card-title">{user?.name}</h2>
                <p>{user?.email}</p>
                <p>{user?.phone}</p>
                <p>{user?.role}</p>
            </div>
        </div>
    );
};

export default Users;