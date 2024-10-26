// /store
'use client'
import {useState, useEffect} from "react";
import StoreApp from "@/components/StoreApp/StoreApp";
import StoreHeader from "@/components/common/StoreHeader/StoreHeader";

export default function StoreHome() {
    const [cartCount, setCartCount] = useState(0);
    const [session, SetSession] = useState(null);



    const addToCart = () => {
        setCartCount(prevCount => prevCount + 1);
    };

    useEffect(() => {
        const fetchSession = async () => {
            const res = await fetch("/api/auth/session");
            const data = await res.json();
            if (!res.ok) {
                SetSession(null);
                return;
            }
            SetSession(data);
        };
        fetchSession();
    }, []);
    
    return (
        <>
            <StoreHeader addToCart={addToCart} cartCount={cartCount} session = {session}/>
            <StoreApp addToCart={ addToCart } session = {session}/>
        </>
    );
}