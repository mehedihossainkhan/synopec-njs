'use client'
import Footer from "@/components/common/Footer/Footer";
import {useState, useEffect} from "react";
import { StoreProvider } from "@/context/StoreContext";
export default function StoreLayout ({children}) {
    
    return (
        <>
            <StoreProvider>
                <div className="store-body">
                    
                    {children}
                    <Footer/>
                </div>
            </StoreProvider>

        </>
    );
}