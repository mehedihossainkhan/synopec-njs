'use client'
import React from 'react';
import { useStore } from '@/context/StoreContext';

const DashBoard = () => {

    const {session} = useStore();

    
    return (
        <>
        {
            session && (
                <>
                    <div className="dashboard-card-wrap">
                        <h2>
                            User Profile
                        </h2>
                        <div className="dashboard-profile-info-wrapper">
                            <div className="dashboard-item">
                                <div className="dashboard-item-label">
                                    <label>
                                        First Name
                                    </label>
                                </div>
                                <div className="dashboard-item-value">
                                    <p>
                                        {session.firstname}
                                    </p>
                                </div>
                            </div>
                            <div className="dashboard-item">
                                <div className="dashboard-item-label">
                                    <label>
                                        Last Name
                                    </label>
                                </div>
                                <div className="dashboard-item-value">
                                    <p>
                                        {session.lastname}
                                    </p>
                                </div>
                            </div>
                            <div className="dashboard-item">
                                <div className="dashboard-item-label">
                                    <label>
                                        Email
                                    </label>
                                </div>
                                <div className="dashboard-item-value">
                                    <p>
                                        {session.email}
                                    </p>
                                </div>
                            </div>

                            <div className="dashboard-item">
                                <div className="dashboard-item-label">
                                    <label>
                                        Phone
                                    </label>
                                </div>
                                <div className="dashboard-item-value">
                                    <p>
                                        {session.phone}
                                    </p>
                                </div>

                            </div>

                            {
                                session.isAdmin && (
                                    <div className="dashboard-item">
                                        <div className="dashboard-item-label">
                                            <label>
                                                Role
                                            </label>
                                        </div>
                                        <div className="dashboard-item-value">
                                            <p>
                                                Admin
                                            </p>
                                        </div>
                                    </div>
                                )
                            }
                        </div>


                    </div>
                </>

            )
        }


        </>
    );
};

export default DashBoard;