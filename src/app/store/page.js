// /store
'use client'
import {useState} from "react";
import StoreApp from "@/components/StoreApp/StoreApp";
import StoreHeader from "@/components/common/StoreHeader/StoreHeader";

export default function StoreHome() {
    const [cartCount, setCartCount] = useState(0);

    const addToCart = () => {
        setCartCount(prevCount => prevCount + 1);
    };
    return (
        <>
            <StoreHeader addToCart={addToCart} cartCount={cartCount}/>
            <StoreApp addToCart={ addToCart }/>
        </>
    );
}