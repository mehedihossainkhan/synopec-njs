'use client'
import checkoutSidebar from "@/components/checkoutSidebar/checkoutSidebar";
import CheckoutSidebar from "@/components/checkoutSidebar/checkoutSidebar";
import BillingDetailsForm from "@/components/BillingDetailsForm/BillingDetailsForm";
import BillingAddress from "@/components/BillingAddress/BillingAddress";

import { useState } from "react";

export default function Checkout () {
    const [choosenAddress, setChoosenAddress] = useState(null);
    
    return (
        <>
           <div class="checkout-section p-t-65">
               <div class="container">
                   <div class="row">
                       <div class="col-xl-7">
                            <BillingAddress choosenAddress={choosenAddress} setChoosenAddress={setChoosenAddress}/>
                       </div>
                       <div class="col-xl-5">
                           <CheckoutSidebar choosenAddress = {choosenAddress}/>
                       </div>
                   </div>
               </div>
           </div>
        </>
    );
}