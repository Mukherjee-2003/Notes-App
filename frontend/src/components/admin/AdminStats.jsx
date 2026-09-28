import {  useEffect, useState } from "react";
import { getAdminStats } from "../../services/adminServices";
import ErrorComponent from "../ErrorComponent";

const AdminStats = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                const result = await getAdminStats();


                if (result.success) {
                    setStats(result.data);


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

        fetchStats();
    }, []);

    if (loading) {
        return <p>loading your page ...</p>;
    }

    if (!loading && message) {
        return <ErrorComponent message={message} />;
    }

    return (
        <div className="max-w-300 mx-auto py-5">
            <h2 className="text-3xl font-bold text-center tracking-tight">
                App Statistics
            </h2>

            <div className="grid grid-cols-3 gap-4 mt-7">
                <div className="border border-slate-400 rounded-md p-5 text-center">
                    <p className="text-sm text-slate-700"> Total Users:</p>{" "}
                    <span className="text-2xl mt-2 font-bold">
                        {stats?.totalUsers}
                    </span>
                </div>
                <div className="border border-slate-400 rounded-md p-4 text-center">
                    <p className="text-sm text-slate-700">
                        {" "}
                        Total Verified Users:
                    </p>{" "}
                    <span className="text-2xl mt-2 font-bold">
                        {stats?.totalVerifiedUsers}
                    </span>
                </div>
                <div className="border border-slate-400 rounded-md p-4 text-center">
                    <p className="text-sm text-slate-700"> Total Notes:</p>{" "}
                    <span className="text-2xl mt-2 font-bold">
                        {stats?.totalNotes}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AdminStats;
