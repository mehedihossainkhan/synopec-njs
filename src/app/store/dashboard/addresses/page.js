'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Addresses() {
    const [addresses, setAddresses] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const fetchAddresses = async () => {
            const response = await fetch('/api/store/address/getaddress', {
                credentials: 'include', // Include cookies for authentication
            });

            if (response.ok) {
                const data = await response.json();
                setAddresses(data.addresses); // Access the addresses array from the response
            } else {
                // Handle errors appropriately (e.g., show a message)
                console.error('Failed to fetch addresses:', response.status);
            }
        };

        fetchAddresses();
    }, []);

    return (
        <>
            <section className="dashboard-addresses">
                <div className="dashboard-card-wrap">
                    <h2>My Addresses</h2>
                    {addresses.length > 0 ? (
                        addresses.map((address, index) => (
                            <div className="address-item" key={index}>
                                <div className="address-item-top">
                                    <div className="label-select-wrap">
                                        <div className="address-select">
                                            <input
                                                type="radio"
                                                id={`address-radio-${index}`}
                                                name="address-radio"
                                            />
                                            <label htmlFor={`address-radio-${index}`}>
                                                <img src="/img/vector/vector-26.svg" alt="" loading="lazy"/>
                                                {address.label}
                                            </label>
                                        </div>
                                    </div>
                                    <div className="edit-btn">
                                        <button
                                            onClick={() => router.push(`/store/dashboard/edit-address/${address.id}`)}>
                                            <img src="/img/vector/vector-29.svg" alt="Edit" loading="lazy" />
                                        </button>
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
                    ) : (
                        <p>No addresses found.</p>
                    )}
                    <div className="add-new-address-btn">
                        <button onClick={() => router.push('/store/dashboard/addresses/addnew')}>
                            Add New Address
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}
