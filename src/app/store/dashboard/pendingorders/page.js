'use client'
import React, { useEffect, useState } from 'react';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [statusFilter, setStatusFilter] = useState('');
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [pagination, setPagination] = useState({
        totalPages: 1,
        totalOrders: 0,
    });

    // Fetch orders from the API with filters and pagination
    const fetchOrders = async () => {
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
                        <div class="form-floating">
                            <select className="form-select outline-none" id="floatingOrderStatus" onChange={handleStatusChange}>
                                <option value="">All</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="shipped">Shipped</option>
                                <option value="outfordelivery">Out for Delivery</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                            <label for="floatingOrderStatus">Order Status</label>
                        </div>
                    </div>

                    {/* Page Size Selector */}
                    <div className='col-xl-6'>
                        <div className="form-floating">
                            <select className="form-select outline-none" id="floatingPageSize" value={pageSize} onChange={handlePageSizeChange}>
                                <option value={5}>5</option>
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                            </select>
                            <label for="floatingPageSize">Orders per Page</label>
                        </div>
                    </div>
                </div>
            </div>
            <div className="dashboard-orders ">
                <div className="accordion" id="accordionExample">

                    { orders.length === 0 && <div className="alert alert-info">No orders found</div> }

                    { orders.length > 0 &&
                        orders.map(order => (
                            <div className="accordion-item" key={order.order_id}>
                                <h2 className="accordion-header">
                                    <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                            data-bs-target={`#collapse-${order.order_id}`} aria-expanded="false" aria-controls={`collapse-${order.order_id}`}>
                                        <div class=" order-border d-flex flex-column">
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
                                <div id={`collapse-${order.order_id}`} class="accordion-collapse collapse " data-bs-parent="#accordionExample">
                                    <div className="order-accord-body">
                                        <div className="order-product-wrap">
                                            {
                                                order.order_item.map(item => (
                                                    <div className="order-product m-t-10" key={item.product_id}>
                                                        <div className="product-left">
                                                            <div className="product-thumb">
                                                                <img src={item.product.img_url || "/img/thumb/thumb-37.png"} alt="thumb"/>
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
                                    </div>

                                </div>
                            </div>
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
