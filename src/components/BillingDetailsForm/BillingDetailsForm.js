import React from 'react';

const BillingDetailsForm = () => {
    return (
        <>
            <div className="billing-details-form">
                <div className="edit-profile-form-wrapper">
                    <h2>Billing Details</h2>
                    <form >
                        <div className="form-group-layout">
                            <div className="form-group">
                                <label htmlFor="name">Name*</label>
                                <input type="text" id="name" name="name" placeholder="Name" required

                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone*</label>
                                <input type="tel" id="phone" name="phone" placeholder="Number" required

                                       maxLength={11}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="district">District*</label>
                            <input type="text" id="district" name="district" placeholder="Type Here" required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="city">City*</label>
                            <input type="text" id="city" name="city" placeholder="Type Here" required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="address">Address*</label>
                            <input type="text" id="address" name="address" placeholder="Type here" required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="postcode">Postcode/Zip Code*</label>
                            <input type="number" id="postcode" name="postcode" placeholder="Type here" required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="note">Note (optional)</label>
                            <input type="text" id="note" name="note" placeholder="Type here"
                            />
                        </div>
                        <label>Select a label for effective delivery:</label>
                        <div className="label-select-wrap">
                            <div className="address-select">
                                <input type="radio" id="address-radio" name="address-radio"

                                />
                                <label htmlFor="address-radio">
                                    <img src="/img/vector/vector-26.svg" alt=""/>
                                    Home
                                </label>
                            </div>
                            <div className="address-select">
                                <input type="radio" id="address-radio-2" name="address-radio"
                                />
                                <label htmlFor="address-radio-2">
                                    <img src="/img/vector/vector-27.svg" alt=""/>
                                    Office
                                </label>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default BillingDetailsForm;