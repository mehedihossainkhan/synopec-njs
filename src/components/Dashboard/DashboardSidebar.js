'use client'
import React from 'react';
import Link from "next/link";
import { useStore } from '@/context/StoreContext';

const DashboardSidebar = () => {
    const {session} = useStore();
    
    

    return (
        <>
            <div class="dashboardSidebar">
                <a class="user-profile-dashboard" href="/store/dashboard">
                    <div class="user-thumb">
                        <button >
                            <img src="/img/thumb/thumb-47.png" alt=""/>
                        </button>

                    </div>
                    <div class="user-meta-wrap">
                        <div class="title">
                            <p>
                                Hello,
                            </p>
                        </div>
                        <div class="user-name">
                            <p>
                                {
                                    session ? session.firstname+ " " + session.lastname : "User"
                                }
                            </p>
                        </div>
                    </div>
                </a>
                <div class="dashboard-head-btn">
                    <Link href="/store/dashboard/myorders">
                    <button>
                        <img src="/img/vector/vector-21.svg" alt="vector"/>
                        My Orders
                    </button>
                    </Link>
                </div>
                <div class="dashboard-head-btn">
                    <Link href="/store/dashboard/editprofile">
                    <button>

                            <img src="/img/vector/vector-22.svg" alt="vector"/>
                            Edit Profile
                    </button>
                    </Link>
                </div>
                <div class="dashboard-head-btn">
                    <Link href="/store/dashboard/changepassword">
                    <button>
                            <img src="/img/vector/vector-23.svg" alt="vector"/>
                            Change Password
                    </button>
                </Link>
                </div>
                <div class="dashboard-head-btn">
                    <Link href="/store/dashboard/addresses">
                    <button>

                            <img src="/img/vector/vector-24.svg" alt="vector"/>
                            My Addresses

                    </button>
                    </Link>
                </div>
                <div class="dashboard-head-btn">
                    <button>
                            <img src="/img/vector/vector-25.svg" alt="vector"/>
                            Logout
                    </button>
                </div>

            </div>
        </>
    );
};

export default DashboardSidebar;