'use client'
import {useState} from 'react';
import { useStore } from "@/context/StoreContext";


const CheckoutSidebar = ({choosenAddress}) => {
    console.log(choosenAddress);
    const {cart, fetchCart} = useStore();

    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const submitOrder = async () => {
        setLoading(true);
        if (!choosenAddress) {
            setError('Please select an address');
            setLoading(false);
            return;
        }

        if (cart.length === 0) {
            setError('Cart is empty');
            setLoading(false);
            return;
        }
        const payload = {
            addressid: choosenAddress.address_id,
            items: cart.map(item => ({
                product_id: item.product_id,
                quantity: item.quantity,
                price:  item.discount ? item.price - item.discount : item.price,
            })),
            discount: 0,
            shipping: choosenAddress.district.toLowerCase() === 'dhaka' ? 75 : 120,

        }

        try{
            const response = await fetch('/api/store/order/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                setSuccess('Order submitted successfully');
                fetchCart();

            } else {
                setError('Failed to submit order');
            }
        } catch (err) { 
            setError('Failed to submit order');
        }
        setLoading(false);

    }
    return (
        <>
            <div class="checkout-sidebar">
                {
                    success ? <div class="alert alert-success">{success}</div> : 
                    (
                        <>
                            {
                                error && <div class="alert alert-danger">{error}</div>
                            }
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
                                            <p>Subtotal <span> ({
                                                cart.reduce((acc, item) => acc + item.quantity, 0)
                                                })</span></p><span>৳{
                                                    (cart.reduce((acc, item) => {
                                                        const priceAfterDiscount = item.discount ? item.price - item.discount : item.price;
                                                        return acc + priceAfterDiscount * item.quantity;
                                                      }, 0)).toLocaleString("en-US")

                                                    }</span>
                                        </div>
                                        <div class="discount">
                                            <p>Discount</p><span>৳0</span>
                                        </div>
                                        <div class="shipping">
                                            <p>Shipping <span> {
                                                choosenAddress && choosenAddress.district.toLowerCase() === 'dhaka' ? '' : '( Outside Dhaka )'
                                                }</span></p><span>৳{
                                                (choosenAddress && choosenAddress.district.toLowerCase() === 'dhaka') ? '75' : '120'
                                                    }</span>
                                        </div>
                                        <div class="total">
                                            <p>Subtotal<span></span></p><span>৳{

                                                (cart.reduce((acc, item) => {
                                                    const priceAfterDiscount = item.discount ? item.price - item.discount : item.price;
                                                    return acc + priceAfterDiscount * item.quantity;
                                                  }, 0) + (choosenAddress && choosenAddress.district.toLowerCase() === 'dhaka' ? 75 : 120)).toLocaleString("en-US")
                                                }</span>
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
                                <button
                                    onClick={submitOrder} disabled={loading}
                                >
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
                        </>

                    )
                }
                
            </div>
        </>
    );
};

export default CheckoutSidebar;