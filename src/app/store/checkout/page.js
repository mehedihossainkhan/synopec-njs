'use client'
import CheckoutSidebar from "@/components/checkoutSidebar/checkoutSidebar";
import BillingAddress from "@/components/BillingAddress/BillingAddress";
import { useState, useEffect } from "react";


export default function Checkout() {
    const [choosenAddress, setChoosenAddress] = useState(null);
    
    return (
        <div className="checkout-section p-t-65">
            <div className="container">
                <div className="row">
                    <div className="col-xl-7">
                        <BillingAddress choosenAddress={choosenAddress} setChoosenAddress={setChoosenAddress} />
                    </div>
                    <div className="col-xl-5">
                        <CheckoutSidebar choosenAddress={choosenAddress} />
                    </div>
                </div>
            </div>
        </div>
    );
}