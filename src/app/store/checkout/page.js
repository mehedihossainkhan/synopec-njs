import checkoutSidebar from "@/components/checkoutSidebar/checkoutSidebar";
import CheckoutSidebar from "@/components/checkoutSidebar/checkoutSidebar";
import BillingDetailsForm from "@/components/BillingDetailsForm/BillingDetailsForm";
import BillingAddress from "@/components/BillingAddress/BillingAddress";


export default function Checkout () {
    return (
        <>
           <div class="checkout-section p-t-65">
               <div class="container">
                   <div class="row">
                       <div class="col-xl-7">
                            <BillingAddress/>
                       </div>
                       <div class="col-xl-5">
                           <CheckoutSidebar/>
                       </div>
                   </div>
               </div>
           </div>
        </>
    );
}