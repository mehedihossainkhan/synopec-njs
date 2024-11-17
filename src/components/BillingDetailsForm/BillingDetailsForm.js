'use client'
import { useState } from 'react';

const BillingDetailsForm = ({
    setCreateAddress,
    setChooseAddress,
    myaddress,
    fetchAddresses
}) => {

    const [address, setAddress] = useState({
        name: "",
        phone: "",
        district: "",
        city: "",
        address: "",
        zip_code: "",
        note: "",
    });
    const [label, setLabel] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        const data = {
            name: address.name,
            phone: address.phone,
            district: address.district,
            city: address.city,
            address: address.address,
            zip_code: address.zip_code,
            note: address.note,
            label: label
        };

        // Send the data to the server
        const response = await fetch('/api/store/address/addaddress', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            setCreateAddress(false);
            setChooseAddress(true);
            fetchAddresses();
        }


    };

    const handleCancel = () => {
        if (myaddress.length > 0) {
            setChooseAddress(true);
            setCreateAddress(false);
            console.log(myaddress, "myaddress");
        } else {
            setCreateAddress(true);
            fetchAddresses();

        }
    }

    return (
        <>
            <div className="billing-details-form">
                <div className="edit-profile-form-wrapper">
                    <h2>My Addresses</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group-layout">
                            <div className="form-group">
                                <label htmlFor="name">Name*</label>
                                <input type="text" id="name" name="name" placeholder="Name" required 
                                    onChange={(e) => setAddress({ ...address, name: e.target.value })}
                                    value={address.name}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone*</label>
                                <input type="tel" id="phone" name="phone" placeholder="Number" required 
                                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                                    value={address.phone}
                                    maxLength={11}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="district">District*</label>
                            <input type="text" id="district" name="district" placeholder="Type Here" required 
                                onChange={(e) => setAddress({ ...address, district: e.target.value })}
                                value={address.district}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="city">City*</label>
                            <input type="text" id="city" name="city" placeholder="Type Here" required 
                                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                value={address.city}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="address">Address*</label>
                            <input type="text" id="address" name="address" placeholder="Type here" required 
                                onChange={(e) => setAddress({ ...address, address: e.target.value })}
                                value={address.address}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="postcode">Postcode/Zip Code*</label>
                            <input type="number" id="postcode" name="postcode" placeholder="Type here" required 
                                onChange={(e) => setAddress({ ...address, zip_code: e.target.value })}
                                value={address.zip_code}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="note">Note (optional)</label>
                            <input type="text" id="note" name="note" placeholder="Type here" 
                                onChange={(e) => setAddress({ ...address, note: e.target.value })}
                                value={address.note}
                            />
                        </div>
                        <label>Select a label for effective delivery:</label>
                        <div className="label-select-wrap">
                            <div className="address-select">
                                <input type="radio" id="address-radio" name="address-radio" 
                                    checked = {label === "Home"} 
                                    onChange={() => setLabel("Home")}
                                />
                                <label htmlFor="address-radio">
                                    <img src="/img/vector/vector-26.svg" alt="" loading="lazy"/>
                                    Home
                                </label>
                            </div>
                            <div className="address-select">
                                <input type="radio" id="address-radio-2" name="address-radio" 
                                    checked = {label === "Office"} 
                                    onChange={() => setLabel("Office")}
                                />
                                <label htmlFor="address-radio-2">
                                    <img src="/img/vector/vector-27.svg" alt="" loading="lazy"/>
                                    Office
                                </label>
                            </div>
                        </div>
                        <div className="edit-from-button-wrap p-t-35">
                            <button type="button" onClick={() => handleCancel()}>Cancel</button>
                            <button className="save-btn" type="submit">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default BillingDetailsForm;