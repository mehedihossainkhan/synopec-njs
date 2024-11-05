'use client'
import {useState, useEffect} from 'react';
import { useStore } from "@/context/StoreContext";

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState(null);

    const fetchOrders = async () => {
        try {
            const response = await fetch('/api/store/order/getorder', {
                credentials: 'include', // Include cookies for authentication
            });

            if (response.ok) {
                const data = await response.json();
                console.log('API Response:', data); // Log the entire response
                if (Array.isArray(data)) {
                    setOrders(data); // Set the entire orders array from the response
                    setError(null); // Clear any previous errors
                } else {
                    // Handle case if response is not an array (shouldn't happen based on your sample response)
                    setError('No orders found');
                    setOrders([]);
                }
            } else {
                // Handle HTTP error
                console.error('Failed to fetch orders:', response.status);
                setError('Failed to fetch orders');
                setOrders([]); // Ensure orders is an empty array
            }
        } catch (err) {
            // Handle any errors during fetch
            console.error('Error fetching orders:', err);
            setError('An error occurred while fetching orders');
            setOrders([]); // Ensure orders is an empty array
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="dashboard-orders ">
            <div class="accordion" id="accordionExample">
                {
                    error && <div class="alert alert-danger">{error}</div>
                }

                { orders.length === 0 && <div class="alert alert-info">No orders found</div> }

                { orders.length > 0 &&
                    orders.map(order => (
                        <div class="accordion-item" key={order.order_id}>
                            <h2 class="accordion-header">
                                <button class="accordion-button" type="button" data-bs-toggle="collapse"
                                        data-bs-target={`#collapse-${order.order_id}`} aria-expanded="false" aria-controls={`collapse-${order.order_id}`}>
                                    <div class=" order-border d-flex flex-column">
                                        <h2>Order ID: {order.order_id}</h2>
                                        <span class="order-meta-wrap">
                                        <span class="order-meta">
                                            Order date: <strong className="fw-semibold">{
                                                new Date(order.createdat).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })
                                                }</strong>
                                        </span>
                                        <span class="order-meta-2">
                                        <img src="/img/vector/vector-28.svg" alt="vector"/>  Estimated delivery: <strong
                                            className="fw-semibold">May 16, 2022</strong>
                                        </span>
                                    </span>
                                    </div>
                                </button>
                            </h2>
                            <div id={`collapse-${order.order_id}`} class="accordion-collapse collapse " data-bs-parent="#accordionExample">
                                <div class="order-accord-body">
                                    <div class="data-progress-bar">
                                        <ol class="progtrckr" data-progtrckr-steps="5">
                                            <li class="progtrckr-done">
                                                Order Confirmed
                                            </li>
                                            <li class="progtrckr-done">Shipped</li>
                                            <li class="progtrckr-done">Out For Delivery</li>
                                            <li class="progtrckr-todo">Delivered</li>
                                        </ol>
                                    </div>
                                    <div class="order-product-wrap">
                                        {
                                            order.order_item.map(item => (
                                                <div class="order-product m-t-10" key={item.product_id}>
                                                    <div class="product-left">
                                                        <div class="product-thumb">
                                                            <img src={item.product.img_url || "/img/thumb/thumb-37.png"} alt="thumb"/>
                                                        </div>
                                                        <div class="product-meta-wrap">
                                                            <div class="product-title">
                                                                <p>{item.product.name}</p>
                                                            </div>
                                                            <div class="product-tag">
                                                                <p class="tag-1">
                                                                    {item.product.capacity}
                                                                </p>
                                                                <p class="tag-2">
                                                                    {item.product.category}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="product-right">
                                                        <div class="product-price">
                                                            <p>
                                                                ৳{item.price}
                                                            </p>
                                                        </div>
                                                        <div class="product-quantity">
                                                            <p>
                                                                Qty: {item.quantity}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        }

                                    </div>
                                    <div class="order-summery">
                                        <h3>
                                            Order Summary
                                        </h3>
                                        <div class="order-summery-item">
                                            <div class="subtotal">
                                                <p>Subtotal <span> ({
                                                        order.order_item.reduce((acc, item) => acc + item.quantity, 0)
                                                    })</span></p><span>৳{
                                                        (order.order_item.reduce((acc, item) => acc + item.price * item.quantity, 0)).toLocaleString("en-US")
                                                    }</span>
                                            </div>
                                            <div class="discount">
                                                <p>Discount</p><span>৳{
                                                    order.discount || 0
                                                }
                                                </span>
                                            </div>
                                            <div class="shipping">
                                                <p>Shipping <span> {
                                                        order.shipping_fee === 75 ? '' : '( Outside Dhaka )'
                                                    }</span></p><span>৳{
                                                        order.shipping_fee
                                                    }</span>
                                            </div>
                                            <div class="total">
                                                <p>Subtotal<span></span></p><span>৳{
                                                    (order.order_item.reduce((acc, item) => acc + item.price * item.quantity, 0) + order.shipping_fee).toLocaleString("en-US")
                                                    }</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))

                }
                
            </div>
        </div>
    );
}