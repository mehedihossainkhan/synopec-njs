'use client'
import StoreHeader from "@/components/common/StoreHeader/StoreHeader";
import Footer from "@/components/common/Footer/Footer";
import {useState, useEffect} from "react";
import Header from "@/components/common/Header/Header";
const headerRoutes = [ "/about", "/catalogues", "/team"];
import {usePathname} from "next/navigation";

export default function StoreLayout ({children}) {
    const pathname = usePathname();
    
    const [session, setSession] = useState(null);
    useEffect(() => {
        const fetchSession = async () => {
            const res = await fetch("/api/auth/session");
            const data = await res.json();
            if (!res.ok) {
                setSession(null);
                return;
            }
            setSession(data);
        };
        fetchSession();
    }, []);

    
    return (
        <>
            <div className="store-body">
                {
                    session && (
                        <>
                            {session.isAdmin ? 'true' : 'false'}, {session.email}, {session.id}, {session.firstname}, {session.lastname}, {session.phone}
                        </>
                    )
                }
                {children}
                <Footer/>
            </div>

        </>
    );
}