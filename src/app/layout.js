"use client"
import "@/public/fonts/plusjankatrasans.css";
import "@/public/custom-boostrap-js/bootstrap.bundle.min.js";
import "@/public/all.min";
import "@/assets/css/bootstrap.min.css";
import "@/assets/css/spacing.css";
import "@/assets/css/fontawesome.min.css";
import "@/assets/scss/main.scss";
import Loading from "@/components/common/Loading/Loading";
import React, {useEffect, useState} from "react";
import {usePathname} from "next/navigation";
import {Metadata} from "@/components/common/Metadata/Metadata";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";

export default function RootLayout({children}) {
    const [isLoading, setIsLoading] = useState(true);
    const pathname = usePathname();
    
    const headerRoutes = ["/", "/about", "/catalogues", "/team"];

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 100); // Adjust the loading duration as needed

        return () => clearTimeout(timer);
    }, [pathname]);

    
    return (
        <html lang="en">
            <head>
                <title>{Metadata.title}</title>
                <meta name="description" content={Metadata.description}/>
                <link rel="icon" href="/img/logo/favicon.png" sizes="any"/>
                <link rel="preconnect" href="https://fonts.googleapis.com"/>
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true"/>
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
                    rel="stylesheet"/>
            </head>
            <body>
                <Loading isLoading={isLoading}/>
                {/* render the header if pathname includes the provided routes */}
                {headerRoutes.includes(pathname) && <Header  pathname={pathname} /> }
                {!isLoading && children}
                {headerRoutes.includes(pathname) && <Footer  pathname={pathname}/> }
            </body>
        </html>
    );
}

