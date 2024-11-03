'use client';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function AddNewAddress() {
    const [addresses, setAddresses] = useState([]);
    const addAddress = async (addressData) => {
        console.log("Adding address:", addressData);
        const session = { user: { id: 'user-id' } }; // Replace with your actual session logic

        if (!session) {
            console.error("User not authenticated");
            return;
        }

        const response = await fetch('/api/store/address', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ...addressData, user_id: session.user.id }),
        });

        if (response.ok) {
            const newAddress = await response.json();
            setAddresses((prev) => [...prev, newAddress]);
            console.log("Address added successfully");
        } else {
            console.error('Failed to add address');
        }
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        console.log("Form submitted"); // Check if this is logged
        const formData = new FormData(event.target);
        const addressData = Object.fromEntries(formData.entries());
        console.log(addressData); // Log the address data
        await addAddress(addressData);
    };

    return (
        <div className="dashboard-address-add-new">
            <div className="edit-profile-form-wrapper">
                <h2>My Addresses</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group-layout">
                        <div className="form-group">
                            <label htmlFor="name">Name*</label>
                            <input type="text" id="name" name="name" placeholder="Name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone*</label>
                            <input type="tel" id="phone" name="phone" placeholder="Number" required />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="district">District*</label>
                        <input type="text" id="district" name="district" placeholder="Type Here" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="city">City*</label>
                        <input type="text" id="city" name="city" placeholder="Type Here" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="address">Address*</label>
                        <input type="text" id="address" name="address" placeholder="Type here" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="postcode">Postcode/Zip Code*</label>
                        <input type="number" id="postcode" name="postcode" placeholder="Type here" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="note">Note (optional)</label>
                        <input type="text" id="note" name="note" placeholder="Type here" />
                    </div>
                    <label>Select a label for effective delivery:</label>
                    <div className="label-select-wrap">
                        <div className="address-select">
                            <input type="radio" id="address-radio" name="address-radio" />
                            <label htmlFor="address-radio">
                                <img src="/img/vector/vector-26.svg" alt="" />
                                Home
                            </label>
                        </div>
                        <div className="address-select">
                            <input type="radio" id="address-radio-2" name="address-radio" />
                            <label htmlFor="address-radio-2">
                                <img src="/img/vector/vector-27.svg" alt="" />
                                Office
                            </label>
                        </div>
                    </div>
                    <div className="edit-from-button-wrap p-t-35">
                        <button type="button" onClick={() => router.back()}>Go Back</button>
                        <button className="save-btn" type="submit">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
