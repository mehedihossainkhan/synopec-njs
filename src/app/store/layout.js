'use client'
import Footer from "@/components/common/Footer/Footer";
import StoreHeader from "@/components/common/StoreHeader/StoreHeader";
import { StoreProvider } from "@/context/StoreContext";
export default function StoreLayout ({children}) {
    
    return (
        <>
            <StoreProvider>
                <div className="store-body">
                    <StoreHeader/>
                    {children}
                    <Footer/>
                </div>
            </StoreProvider>

        </>
    );
}