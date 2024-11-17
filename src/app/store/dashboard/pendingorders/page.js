'use client'
import { set, update } from 'lodash';
import React, { useEffect, useState } from 'react';
const formatDate = (dateTime) => {
    if (!dateTime) return '';
    return dateTime.split('T')[0]; // Extracts the date portion from "YYYY-MM-DDTHH:MM:SSZ" format
};

const Order = ({ order }) => {
    const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState(formatDate(order.delivered_date )|| '');
    const [estimatedShippedDate, setEstimatedShippedDate] = useState(formatDate(order.shipped_date) || '');
    const [estimatedOutForDeliveryDate, setEstimatedOutForDeliveryDate] = useState( formatDate(order.out_for_delivery_date) || '');
    const [loading, setLoading] = useState(false);

    const handleConfirmOrder = async () => {
        setLoading(true);
        if (!estimatedDeliveryDate || !estimatedShippedDate || !estimatedOutForDeliveryDate) {
            alert('Please set estimated dates');
            setLoading(false);
            return;
        }
        const response = await fetch('/api/admin/order/updateorder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: order.order_id,
                status: {
                    status: 'confirmed',
                    order_confirm_date: new Date().toISOString(),
                    delivered_date: new Date(estimatedDeliveryDate).toISOString(),
                    shipped_date: new Date(estimatedShippedDate).toISOString(),
                    out_for_delivery_date: new Date(estimatedOutForDeliveryDate).toISOString(),
                    updatedat: new Date().toISOString(),
                },
            }),
        });

        if (response.ok) {
            alert('Order confirmed');
            window.location.reload();
        } else {
            alert('Failed to confirm order');
        }
        setLoading(false);
    }

    const handleSetShipped = async () => {
        setLoading(true);
        if (!estimatedDeliveryDate || !estimatedOutForDeliveryDate) {
            alert('Please set estimated delivery date and out for delivery date');
            setLoading(false);
            return;
        }
        const response = await fetch('/api/admin/order/updateorder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: order.order_id,
                status: {
                    status: 'shipped',
                    delivered_date: new Date(estimatedDeliveryDate).toISOString(),
                    shipped_date: new Date().toISOString(),
                    out_for_delivery_date: new Date(estimatedOutForDeliveryDate).toISOString(),
                    updatedat: new Date().toISOString(),
                },
            }),
        });

        if (response.ok) {
            alert('Order shipped');
            window.location.reload();
        } else {
            alert('Failed to ship order');
        }
        setLoading(false);
    }

    const handleSetOutForDelivery = async () => {
        setLoading(true);

        if (!estimatedDeliveryDate) {
            alert('Please set estimated delivery date');
            setLoading(false);
            return;
        }
        const response = await fetch('/api/admin/order/updateorder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: order.order_id,
                status: {
                    status: 'outfordelivery',
                    delivered_date: new Date(estimatedDeliveryDate).toISOString(),
                    out_for_delivery_date: new Date().toISOString(),
                    updatedat: new Date().toISOString(),
                },
            }),
        });

        if (response.ok) {
            alert('Order out for delivery');
            window.location.reload();
        } else {
            alert('Failed to set order out for delivery');
        }
        setLoading(false);
    }

    const handleSetDelivered = async () => {
        setLoading(true);
        const response = await fetch('/api/admin/order/updateorder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: order.order_id,
                status: {
                    status: 'delivered',
                    delivered_date: new Date().toISOString(),
                    updatedat: new Date().toISOString(),
                },
            }),
        });

        if (response.ok) {
            alert('Order delivered');
            window.location.reload();
        } else {
            alert('Failed to deliver order');
        }
        setLoading(false);
    }

    const handleCancelOrder = async () => {
        setLoading(true);
        const response = await fetch('/api/admin/order/updateorder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: order.order_id,
                status: {
                    status: 'cancelled',
                    updatedat: new Date().toISOString(),
                },
            }),
        });

        if (response.ok) {
            alert('Order cancelled');
            window.location.reload();
        } else {
            alert('Failed to cancel order');
        }
        setLoading(false);
    }
    return (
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
                            Order status: <strong className="fw-semibold">{order.status}</strong>
                        </span>
                    </span>
                    </div>
                </button>
            </h2>
            <div id={`collapse-${order.order_id}`} className="accordion-collapse collapse " data-bs-parent="#accordionExample">
                <div className="order-accord-body">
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

                    <div className="order-summery">
                        <h3>
                            Shipping Address
                        </h3>

                        <div className="order-summery-item">
                            <div className="subtotal">
                                <p>Name</p><span>{order.address.name}</span>
                            </div>
                            <div className="discount">
                                <p>Phone</p><span>{order.address.phone}</span>
                            </div>
                            <div className="discount">
                                <p>Address</p><span>{order.address.address}, {order.address.city}, {order.address.district}, {order.address.zip_code}</span>
                            </div>
                            <div className="discount">
                                <p>Location</p><span>{order.address.label}</span>
                            </div>
                        </div>
                    </div>

                    <div className="order-summery">
                        <h3>
                            User Information
                        </h3>

                        <div className="order-summery-item">
                            <div className="subtotal">
                                <p>Name</p><span>{order.user.firstname} {order.user.lastname}</span>
                            </div>
                            <div className="discount">
                                <p>Email</p><span>{order.user.email}</span>
                            </div>
                            <div className="discount">
                                <p>Phone</p><span>{order.user.phone}</span>
                            </div>
                        </div>
                    </div>

                    {
                        order.status !== 'cancelled' && order.status !== 'delivered' && order.status !== 'outfordelivery' && (
                            <div className="order-summery m-b-20">
                                <h3>
                                    Set Estimated Dates
                                </h3>
                            
                                <div className="order-summery-item">
                                    {
                                        (order.status === 'pending' || order.status === 'shipped' || order.status === 'confirmed') && (
                                            <div className="subtotal">
                                                <label htmlFor="estimateddeliverydate">
                                                    <p>
                                                        Estimated Delivery Date
                                                    </p>
                                                </label>
                                                <input type="date" id="estimateddeliverydate" name="estimateddeliverydate" value={estimatedDeliveryDate} onChange={(e) => setEstimatedDeliveryDate(e.target.value)}/>
                                            </div>
                                        )
                                    }
                                    {
                                        order.status === 'pending' && (
                                            <div className="discount">
                                                <label htmlFor="estimatedshippeddate">
                                                    <p>
                                                        Estimated Shipped Date
                                                    </p>
                                                </label>
                                                <input type="date" id="estimatedshippeddate" name="estimatedshippeddate" value={estimatedShippedDate} onChange={(e) => setEstimatedShippedDate(e.target.value)}/>
                                            </div>
                                        )
                                    }
                                    {
                                        (order.status === 'pending' || order.status === 'confirmed') && (
                                            <div className="discount">
                                                <label htmlFor="estimatedoutfordeliverydate">
                                                    <p>
                                                        Estimated Out for Delivery Date
                                                    </p>
                                                </label>
                                                <input type="date" id="estimatedoutfordeliverydate" name="estimatedoutfordeliverydate" value={estimatedOutForDeliveryDate} onChange={(e) => setEstimatedOutForDeliveryDate(e.target.value)}/>
                                            </div>
                                        )
                                    }
        

                                </div>

                            </div>
                        )
                    }
                    <div className="order-summery">
                        {
                            order.status !== 'cancelled' && order.status !== 'delivered' && (
                                <>  
                                    <div className='order-summery-item p-b-30 d-flex justify-content-center'>
                                        <button className='btn btn-danger m-r-15'
                                            onClick={handleCancelOrder} disabled={loading}
                                        >
                                            Cancel
                                        </button>
                                        {
                                            order.status === 'pending' && (
                                                <button className='btn btn-danger'
                                                    onClick={handleConfirmOrder} disabled={loading}>
                                                
                                                        Set Confirm order
                                                </button>
                                            )
                                        }
                                        {
                                            order.status === 'confirmed' && (
                                                <button className='btn btn-danger'
                                                    onClick={handleSetShipped} disabled={loading}
                                                >
                                                    Set Order Shipped
                                                </button>
                                            )
                                        }
                                        {
                                            order.status === 'shipped' && (
                                                <button className='btn btn-danger'
                                                    onClick={handleSetOutForDelivery} disabled={loading}
                                                >
                                                    Set Out for Delivery
                                                </button>
                                            )
                                        }
                                        {
                                            order.status === 'outfordelivery' && (
                                                <button className='btn btn-danger'
                                                    onClick={handleSetDelivered} disabled={loading}
                                                >
                                                    Set Delivered
                                                </button>
                                            )
                                        }

                                    </div>

                                </>
                            )
                        }
                    </div>
                </div>

            </div>
        </div>
    );
};


const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [statusFilter, setStatusFilter] = useState('');
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [pagination, setPagination] = useState({
        totalPages: 1,
        totalOrders: 0,
    });

    const [loading, setLoading] = useState(false);

    

    // Fetch orders from the API with filters and pagination
    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await fetch(`/api/admin/order/getallorder?status=${statusFilter}&page=${page}&pageSize=${pageSize}`);
            const data = await response.json();
            if (response.ok) {
                setOrders(data.orders);
                setPagination(data.pagination);
            } else {
                setOrders([]);
            }

        } catch (error) {
            console.error("Failed to fetch orders:", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchOrders();
    }, [statusFilter, page, pageSize]);

    const handleStatusChange = (e) => {
        setStatusFilter(e.target.value);
        setPage(1); // Reset to first page when filter changes
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    const handlePageSizeChange = (e) => {
        setPageSize(parseInt(e.target.value, 10));
        setPage(1); // Reset to first page when page size changes
    };

    return (
        <>
            <div className='dashboard-card-wrap m-b-20'>
                <h2>Admin Orders Management</h2>
                <div className='row'>

                    <div className='col-xl-6'>
                        

                            <label htmlFor="floatingOrderStatus" className='form-label text-danger'>Order Status</label>
                            <select className="form-select outline-none" id="floatingOrderStatus" onChange={handleStatusChange}>
                                <option value="">All</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="shipped">Shipped</option>
                                <option value="outfordelivery">Out for Delivery</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        
                    </div>

                    {/* Page Size Selector */}
                    <div className='col-xl-6'>
                        
                            <label htmlFor="floatingPageSize" className='form-label text-danger'>Orders per Page</label>
                            <select className="form-select outline-none" id="floatingPageSize" value={pageSize} onChange={handlePageSizeChange}>
                                <option value={5}>5</option>
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                            </select>
                        
                    </div>
                </div>
            </div>
            <div className="dashboard-orders ">
                <div className="accordion" id="accordionExample">
                    { loading && <div className="alert alert-info">Loading...</div> }
                    { !loading && orders.length === 0 && <div className="alert alert-info">No orders found</div> }

                    { orders.length > 0 &&
                        orders.map(order => (
                            <Order order={order} key={order.order_id}/>
                        ))

                    }
                    
                </div>
            </div>
            <div className='d-flex align-items-center justify-content-center m-t-20  g-5'>
                <button className='btn btn-danger' onClick={() => handlePageChange(page - 1)} disabled={page <= 1}>
                    Previous
                </button>
                <span className='p-r-20 p-l-20'>Showing {page} of {pagination.totalPages} </span>
                <button className='btn btn-danger' onClick={() => handlePageChange(page + 1)} disabled={page >= pagination.totalPages}>
                    Next
                </button>
            </div>
        </>
    );
};

export default AdminOrders;
