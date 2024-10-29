import DashboardSidebar from "@/components/Dashboard/DashboardSidebar";

export default function DashboardLayout ({children}) {
    return (
        <>
            <div class="dashboard-layout p-t-65">
                <div class="container">
                    <div class="row">
                        <div class="col-xl-4">
                            <DashboardSidebar/>
                        </div>
                        <div class="col-xl-8">
                            {children}
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}