'use client'
import DashboardSidebar from "@/components/Dashboard/DashboardSidebar";
import {StoreProvider} from "@/context/StoreContext";
import {useEffect} from "react";

export default function DashboardLayout ({children}) {
    return (
        <StoreProvider>
            <div className="dashboard-layout p-t-65">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-4">
                            <DashboardSidebar/>
                        </div>
                        <div className="col-xl-8">
                            {children}
                        </div>
                    </div>
                </div>
            </div>

        </StoreProvider>
    );
}