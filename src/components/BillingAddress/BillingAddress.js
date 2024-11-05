'use client'
import React, { use } from 'react';
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import BillingDetailsForm from '../BillingDetailsForm/BillingDetailsForm';


const BillingAddress = ({choosenAddress, setChoosenAddress}) => {

    const [address, setAddress] = useState([]);
    const [createAddress, setCreateAddress] = useState(false);
    const [chooseAddress, setChooseAddress] = useState(false);

    const fetchAddresses = async () => {
        const response = await fetch('/api/store/address/getaddress', {
            credentials: 'include', // Include cookies for authentication
        });

        if (response.ok) {
            const data = await response.json();
            setAddress(data.addresses); // Access the addresses array from the response
        } else {
            // Handle errors appropriately (e.g., show a message)
            console.error('Failed to fetch addresses:', response.status);
        }
    };
    
    useEffect(() => {

        fetchAddresses();


    }, []);

    useEffect(() => {
        if (address.length > 0) {
            setChoosenAddress(address[0]);
            setCreateAddress(false);
        } else {
            setCreateAddress(true);
        }
    }, [address]);

    if (createAddress) {
        return (
            <BillingDetailsForm 
                setCreateAddress={setCreateAddress}
                setChooseAddress={setChooseAddress}
                myaddress = {address}
                fetchAddresses = {fetchAddresses}
            />
        )
    }

    return (
        <>
            <div className="billing-address">
                <div className="edit-profile-form-wrapper">
                    <h2>Billing Details</h2>
                    
                    {
                        choosenAddress && !chooseAddress && !createAddress && (
                            <div className="shipping-address-card">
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
                                            {choosenAddress.label}
                                        </label>
                                    </div>
                                </div>

                                <div className="address-body">
                                    <p className="user_name">{choosenAddress.name}</p>
                                    <p className="address_text">
                                        {choosenAddress.address}, {choosenAddress.district}, {choosenAddress.city}, {choosenAddress.zip_code}
                                    </p>
                                    <p className="user-tel">{choosenAddress.phone}</p>
                                </div>
                            </div>
                        )
                    }
                    {
                        chooseAddress && !createAddress && (
                            address.map((address, index) => (
                                <div className="shipping-address-card m-t-10" key={index}
                                        onClick={() => {
                                            setChoosenAddress(address);
                                            setChooseAddress(false);
                                        }}
                                >
                                    <div className="label-select-wrap">
                                        <div className="address-select">
                                            <input
                                                type="radio"
                                                id={`address-radio-${index}`}
                                                name="address-radio"
                                            />
                                            <label htmlFor={`address-radio-${index}`}>
                                                <img src="/img/vector/vector-26.svg" alt=""/>
                                                {address.label}
                                            </label>
                                        </div>
                                    </div>

                                    <div className="address-body">
                                        <p className="user_name">{address.name}</p>
                                        <p className="address_text">
                                            {address.address}, {address.district}, {address.city}, {address.zip_code}
                                        </p>
                                        <p className="user-tel">{address.phone}</p>
                                    </div>
                                </div>
                            ))
                        )
                    }
                    
                    <div className="edit-from-button-wrap p-t-35">
                        
                        {   !createAddress && !chooseAddress && (
                                <>
                                    <button type="button" onClick={() => 
                                        setChooseAddress(true)
                                    }>Change Address</button>
                                    <button className="save-btn" type="submit"
                                        onClick={() => {
                                            setCreateAddress(true);
                                            setChooseAddress(false);
                                        }}
                                    >Add New Address</button>
                                </>
                            )
                        }
                        {   createAddress && (
                            <button className="save-btn" type="submit"
                                onClick={() => {
                                    setCreateAddress(false);
                                    setChooseAddress(false);
                                }}
                            >Cancel</button>
                        )
                        }
                        {   chooseAddress && (
                            <button className="save-btn" type="submit"
                                onClick={() => {
                                    setChooseAddress(false);
                                    setCreateAddress(false);
                                }}
                            >Cancel</button>
                        )    
                        }
                    </div>
                </div>
            </div>
        </>
    );
};

export default BillingAddress;