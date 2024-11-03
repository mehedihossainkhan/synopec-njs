'use client'
import React from 'react';
import {useRouter} from "next/navigation";

const BillingAddress = () => {
    return (
        <>
            <div className="billing-address">
                <div className="edit-profile-form-wrapper">
                    <h2>Billing Details</h2>
                    <div class="shipping-address-card">
                        <p className="title">Shipping Address</p>
                        <div className="label-select-wrap">
                            <div className="address-select">
                                <input
                                    type="radio"
                                    id={`address-radio`}
                                    name="address-radio"
                                />
                                <label htmlFor={`address-radio`}>
                                    <img src="/img/vector/vector-26.svg" alt=""/>
                                    Home
                                </label>
                            </div>
                        </div>

                        <div className="address-body">
                            <p className="user_name">Jhon De</p>
                            <p className="address_text">
                                Apartment - 007, House no. 007, Road no. 007, Block - A, Joypurhat House Building
                                Joypurhat, Rajshahi, Bangladesh
                            </p>
                            <p className="user-tel">017XX XXX XXX</p>
                        </div>
                    </div>
                    <div className="edit-from-button-wrap p-t-35">
                        <button type="button" onClick={() => router.back()}>Change Address</button>
                        <button className="save-btn" type="submit">Add New Address</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BillingAddress;