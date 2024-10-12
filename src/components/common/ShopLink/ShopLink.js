import Link from "next/link"

import React from 'react';

const ShopLink = () => {
    return (
        <>
         <section className="shoplink-section p-t-65 p-b-65">
             <div className="container">
                 <div className="row">
                     <div className="col-xl-12 text-center">
                         <h2 className="common-title m-b-65">
                             Browse our range of <span>Premium Lubricants</span>  today
                         </h2>
                         <Link href="#" className="hero-btn">
                             Visit Store
                         </Link>
                     </div>
                 </div>
             </div>
         </section>
        </>
    );
};

export default ShopLink;