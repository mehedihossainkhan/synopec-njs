'use client'
import StoreHeader from "@/components/common/StoreHeader/StoreHeader";
import Footer from "@/components/common/Footer/Footer";
import React, {useState} from "react";
import Header from "@/components/common/Header/Header";
const headerRoutes = [ "/about", "/catalogues", "/team"];
import {usePathname} from "next/navigation";

export default function StoreLayout ({children}) {
    
    const pathname = usePathname();
    return (
        <>
            {headerRoutes.includes(pathname) && <StoreHeader   pathname={pathname}/> }
            <div className="store-body">
                {children}
                <Footer/>
            </div>

        </>
    );
}