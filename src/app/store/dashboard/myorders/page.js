'use client'
import {useState, useEffect} from 'react';

function formatDate(date) {
    const dayOfWeek = new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date); // e.g. 'Wed'
    const dayOfMonth = date.getDate(); // e.g. 11
    const month = new Intl.DateTimeFormat('en', { month: 'short' }).format(date); // e.g. 'Jan'
  
    // Function to get the ordinal suffix for the day of the month
    function getOrdinalSuffix(n) {
      const j = n % 10;
      const k = n % 100;
      if (j === 1 && k !== 11) {
        return n + "st";
      }
      if (j === 2 && k !== 12) {
        return n + "nd";
      }
      if (j === 3 && k !== 13) {
        return n + "rd";
      }
      return n + "th";
    }
  
    const dayWithOrdinal = getOrdinalSuffix(dayOfMonth);
  
    // Combine all parts and return the formatted string
    return `${dayOfWeek}, ${dayWithOrdinal} ${month}`;
}

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);


    const fetchOrders = async () => {
        setLoading(true);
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
        setLoading(false);
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="dashboard-orders ">
            <div className="accordion" id="accordionExample">

                {
                    error && <div className="alert alert-danger">{error}</div>
                }
                {
                    loading && <div className="alert alert-info">Loading...</div>
                }

                { !loading && orders.length === 0 && <div className="alert alert-info">No orders found</div> }

                { orders.length > 0 &&
                    orders.map(order => (
                        <div className="accordion-item" key={order.order_id}>
                            <h2 className="accordion-header">
                                <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                        data-bs-target={`#collapse-${order.order_id}`} aria-expanded="false" aria-controls={`collapse-${order.order_id}`}>
                                    <div className=" order-border d-flex flex-column">
                                        <h2>Order ID: {order.order_id}</h2>
                                        <span className="order-meta-wrap">
                                        <span className="order-meta">
                                            Order date: <strong className="fw-semibold">{
                                                new Date(order.createdat).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })
                                                }</strong>
                                        </span>
                                        <span className="order-meta-2">
                                            {
                                                (order.status === 'pending' || order.status === "cancelled" || order.status === "delivered") ? (
                                                    <>
                                                        Order status: <strong className="fw-semibold">{order.status}</strong>
                                                    </>
                                                ) : (
                                                    <>
                                                    <img src="/img/vector/vector-28.svg" alt="vector" loading="lazy"/>  Estimated delivery: <strong
                                                        className="fw-semibold">{

                                                        new Date(order.delivered_date).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                        })
                                                        }</strong>
                                                    
                                                    </>
                                                )
                                            }
                                        </span>
                                    </span>
                                    </div>
                                </button>
                            </h2>
                            <div id={`collapse-${order.order_id}`} className="accordion-collapse collapse " data-bs-parent="#accordionExample">
                                <div className="order-accord-body">
                                    {
                                        order.status === 'cancelled' && (
                                            <div className="alert alert-danger">
                                                This order has been cancelled
                                            </div>
                                        )
                                    }
                                    {
                                        order.status !== 'cancelled' && (
                                            <div className="data-progress-bar">
                                                <ol className="progtrckr" data-progtrckr-steps="5">
                                                    <li className={order.status !== 'pending' ? 'progtrckr-done' : 'progtrckr-todo'}
                                                        data-date = {
                                                            order.order_confirm_date && formatDate(new Date(order.order_confirm_date))
                                                        }>
                                                    
                                                        Order Confirmed
                                                    </li>
                                                    <li className={order.status === 'shipped' || order.status ==='outfordelivery' || order.status === "delivered" ? 'progtrckr-done' : 'progtrckr-todo'}
                                                        data-date = {
                                                            order.shipped_date && formatDate(new Date(order.shipped_date))
                                                        }
                                                    >
                                                        Shipped
                                                    </li>
                                                    <li className={order.status === 'outfordelivery' || order.status === "delivered" ? 'progtrckr-done' : 'progtrckr-todo'}
                                                        data-date = {
                                                            order.out_for_delivery_date && formatDate(new Date(order.out_for_delivery_date))
                                                        }
                                                    >
                                                        Out For Delivery
                                                    </li>
                                                    <li className={order.status === 'delivered' ? 'progtrckr-done' : 'progtrckr-todo'}
                                                        data-date = {
                                                            order.delivered_date && formatDate(new Date(order.delivered_date))
                                                        }
                                                    >
                                                        Delivered
                                                    </li>
                                                
                                                </ol>
                                            </div>
                                        )
                                    }
                                    <div className="order-product-wrap">
                                        {
                                            order.order_item.map(item => (
                                                <div className="order-product m-t-10" key={item.product_id}>
                                                    <div className="product-left">
                                                        <div className="product-thumb">
                                                            <img src={item.product.img_url || "/img/thumb/thumb-37.png"} alt="thumb" loading="lazy"/>
                                                        </div>
                                                        <div className="product-meta-wrap">
                                                            <div className="product-title">
                                                                <p>{item.product.name}</p>
                                                            </div>
                                                            <div className="product-tag">
                                                                <p className="tag-1">
                                                                    {item.product.capacity}
                                                                </p>
                                                                <p className="tag-2">
                                                                    {item.product.category}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-right">
                                                        <div className="product-price">
                                                            <p>
                                                                ৳{item.price}
                                                            </p>
                                                        </div>
                                                        <div className="product-quantity">
                                                            <p>
                                                                Qty: {item.quantity}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        }

                                    </div>
                                    <div className="order-summery">
                                        <h3>
                                            Order Summary
                                        </h3>
                                        <div className="order-summery-item">
                                            <div className="subtotal">
                                                <p>Subtotal <span> ({
                                                        order.order_item.reduce((acc, item) => acc + item.quantity, 0)
                                                    })</span></p><span>৳{
                                                        (order.order_item.reduce((acc, item) => acc + item.price * item.quantity, 0)).toLocaleString("en-US")
                                                    }</span>
                                            </div>
                                            <div className="discount">
                                                <p>Discount</p><span>৳{
                                                    order.discount || 0
                                                }
                                                </span>
                                            </div>
                                            <div className="shipping">
                                                <p>Shipping <span> {
                                                        order.shipping_fee === 75 ? '' : '( Outside Dhaka )'
                                                    }</span></p><span>৳{
                                                        order.shipping_fee
                                                    }</span>
                                            </div>
                                            <div className="total">
                                                <p>Subtotal<span></span></p><span>৳{
                                                    (order.order_item.reduce((acc, item) => acc + item.price * item.quantity, 0) + order.shipping_fee).toLocaleString("en-US")
                                                    }</span>
                                            </div>
                                        </div>
                                    </div>
                                    {
                                        order.status === 'pending' && (
                                            <div className="order-action m-b-20">
                                                <button className="btn btn-danger"
                                                        onClick={async () => {
                                                            try {
                                                                const response = await fetch('/api/store/order/cancelorder', {
                                                                    method: 'POST',
                                                                    credentials: 'include', // Include cookies for authentication
                                                                    headers: {
                                                                        'Content-Type': 'application/json',
                                                                    },
                                                                    body: JSON.stringify({ order_id: order.order_id }),
                                                                });

                                                                if (response.ok) {
                                                                    
                                                                    fetchOrders();
                                                                } else {
                                                                    // Handle HTTP error
                                                                    console.error('Failed to cancel order:', response.status);
                                                                    setError('Failed to cancel order');
                                                                }
                                                            } catch (err) {
                                                                // Handle any errors during fetch
                                                                console.error('Error cancelling order:', err);
                                                                setError('An error occurred while cancelling order');
                                                            }
                                                        }}
                                                >Cancel Order</button>
                                            </div>
                                        )
                                    }
                                    <div className="order-summery">
                                        <div className="order-summery-item">
                                            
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