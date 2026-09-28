import { useEffect, useState } from "react";
import { getAdminUsers } from "../../services/adminServices";
import ErrorComponent from "../ErrorComponent";

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(null);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const result = await getAdminUsers();

                console.log(result.data);

                if (result.success) {

                    setUsers(result.data);

                    setMessage(null);

                    return;
                }
                setMessage(result.error);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) {
        return <p>Loading users...</p>;
    }

    if (!loading && message) {
        return <ErrorComponent message={message} />;
    }

    return (
        <div className="max-w-300 mx-auto py-7">
            <h3 className="text-2xl  tracking-tight font-bold">Users List:</h3>

            {users.length > 0 ? (
                <table className="border-collapse rounded-md w-full mt-5 table-auto border border-gray-600">
                    <thead>
                        <tr>
                            <th className="border border-gray-400 p-3">Name</th>
                            <th className="border border-gray-400 p-3">Email</th>
                            <th className="border border-gray-400 p-3">
                                Verification Status
                            </th>
                            <th className="border border-gray-400 p-3">Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr className="text-center">
                                <td className="border border-gray-400 p-3">{user.name}</td>
                                <td className="border border-gray-400 p-3">{user.email}</td>
                                <td className="border border-gray-400 p-3">
                                    {user.emailVerified
                                        ? "verified"
                                        : "unverified"}
                                </td>
                                <td className="border border-gray-400 p-3">{user.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>no users to show</p>
            )}
        </div>
    );
};

export default AdminUsers;
