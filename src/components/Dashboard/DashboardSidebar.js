import React from 'react';

const DashboardSidebar = () => {
    return (
        <>
            <div class="dashboardSidebar">
                <div class="user-profile-dashboard">
                    <div class="user-thumb">
                        <button>
                            <img src="/img/thumb/thumb-30.png" alt=""/>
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
                                James Bond
                            </p>
                        </div>
                    </div>
                </div>
                <div class="dashboard-head-btn">
                    <button>
                        <img src="/img/vector/vector-21.svg" alt="vector"/>
                        My Orders
                    </button>
                </div>
                <div class="dashboard-head-btn">
                    <button>
                        <img src="/img/vector/vector-22.svg" alt="vector"/>
                        Edit Profile
                    </button>
                </div>
                <div class="dashboard-head-btn">
                    <button>
                        <img src="/img/vector/vector-23.svg" alt="vector"/>
                        Change Password
                    </button>
                </div>
                <div class="dashboard-head-btn">
                    <button>
                        <img src="/img/vector/vector-24.svg" alt="vector"/>
                        My Addresses
                    </button>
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