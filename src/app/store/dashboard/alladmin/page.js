'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
const AllAdmin = () => {
    const [loading, setLoading] = useState(false);
    const [admins, setAdmins] = useState([]);
    const [error, setError] = useState("");
    const router = useRouter()
    // Fetch all admin users from the API
    const fetchAdmins = async () => {
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/admin/getalladmins", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const data = await res.json();

            if (res.ok) {
                setAdmins(data.admins);
            } else {
                setError(data.message || "Failed to fetch admins");
            }
        } catch (err) {
            setError("An error occurred while fetching admin data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmins();
    }, []);

    return (
        <section className="dashboard-addresses">
            <div className="dashboard-card-wrap">
                <h2>All Admin Accounts</h2>

                {loading && <p>Loading...</p>}
                {error && <p className="alert alert-danger">{error}</p>}

                {!loading && admins.length === 0 && !error && <p>No admins found.</p>}

                {!loading && admins.length > 0 && (
                    <div>
                        {admins.map((admin) => (
                            <div className="address-item" key={admin.email}>
                                <div className="address-body">
                                    <h3>{admin.firstname} {admin.lastname}</h3>
                                    <p>{admin.email}</p>
                                    <p>{admin.phone}</p>
                                    <p>{new Date(admin.createdat).toLocaleDateString()}</p>

                                </div>
                            </div>
                        ))}
                    </div>
                        
                )}
                <div className="add-new-address-btn">
                    <button onClick={() => router.push('/store/dashboard/alladmin/adminadd')}>
                        Add New Admin
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AllAdmin;
