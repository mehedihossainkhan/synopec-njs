import React from 'react';

const CheckoutSidebar = () => {
    return (
        <>
            <div class="checkout-sidebar">
                <div class="promo-code">
                    <p>
                        Apply a Promo Code or Discount Coupon
                    </p>
                    <div class="promo-input">
                        <input type="text" placeholder="Promo Code"/>
                        <button type="submit">
                            Apply
                        </button>
                    </div>
                </div>
                <div class="order-summery-wrap">
                    <div class="order-summery">
                        <h3>
                            Order Summary
                        </h3>
                        <div class="order-summery-item">
                            <div class="subtotal">
                                <p>Subtotal <span> (4 Items)</span></p><span>৳9,275</span>
                            </div>
                            <div class="discount">
                                <p>Discount</p><span>৳75</span>
                            </div>
                            <div class="shipping">
                                <p>Shipping <span> (Outside Dhaka)</span></p><span>৳120</span>
                            </div>
                            <div class="total">
                                <p>Subtotal<span></span></p><span>৳9,320</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="ps-text">
                    <p>
                        P.S: delivery charges may vary depending on location
                    </p>
                </div>
                <div class="place-order-btn">
                    <button>
                        Place Order
                    </button>
                </div>
                <div class="agreement-text">
                    <p>
                        By placing your order you agree to our <a href="#">Terms & Conditions</a> , <a href="#">Privacy</a> , and <a
                        href="#">Returns Policies</a> . You
                        also consent to some of your data being stored byt Sinopec which may be used to make future
                        shopping experiences better for you.
                    </p>
                </div>
            </div>
        </>
    );
};

export default CheckoutSidebar;