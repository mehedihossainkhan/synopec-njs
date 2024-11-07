
import React from 'react';
import Link from "next/link";
import { useStore } from '@/context/StoreContext';
import { useRouter } from 'next/navigation';

const DashboardSidebar = () => {
    const {session, setSession} = useStore();
    const router = useRouter();
    const logout = async () => {
        const res = await fetch("/api/auth/logout", {
            method: "POST",
        });

        if (res.ok) {
            setSession(null);
            router.push("/store");
        }
    }

    return (
        <>
            <div className="dashboardSidebar">
                <a className="user-profile-dashboard" href="/store/dashboard">
                    <div className="user-thumb">
                        <button >
                            <img src="/img/thumb/thumb-47.png" alt=""/>
                        </button>

                    </div>
                    <div className="user-meta-wrap">
                        <div className="title">
                            <p>
                                Hello,
                            </p>
                        </div>
                        <div className="user-name">
                            <p>
                                {
                                    session ? session.firstname+ " " + session.lastname : "User"
                                }
                            </p>
                        </div>
                    </div>
                </a>
                <div className="dashboard-head-btn">
                    <Link href="/store/dashboard/myorders">
                    <button>
                        <img src="/img/vector/vector-21.svg" alt="vector"/>
                        My Orders
                    </button>
                    </Link>
                </div>
                <div className="dashboard-head-btn">
                    <Link href="/store/dashboard/editprofile">
                    <button>

                            <img src="/img/vector/vector-22.svg" alt="vector"/>
                            Edit Profile
                    </button>
                    </Link>
                </div>
                <div className="dashboard-head-btn">
                    <Link href="/store/dashboard/changepassword">
                    <button>
                            <img src="/img/vector/vector-23.svg" alt="vector"/>
                            Change Password
                    </button>
                </Link>
                </div>
                <div className="dashboard-head-btn">
                    <Link href="/store/dashboard/addresses">
                    <button>

                            <img src="/img/vector/vector-24.svg" alt="vector"/>
                            My Addresses

                    </button>
                    </Link>
                </div>
                <div className="dashboard-head-btn">
                    <button
                        onClick={logout}
                    >
                            <img src="/img/vector/vector-25.svg" alt="vector"/>
                            Logout
                    </button>
                </div>

            </div>
        </>
    );
};

export default DashboardSidebar;