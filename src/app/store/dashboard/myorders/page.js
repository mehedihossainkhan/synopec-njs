// /store/dashboard/myorders

export default function MyOrders() {
    return (
        <div className="dashboard-orders ">
            <div class="accordion" id="accordionExample">
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            <div class=" order-border d-flex flex-column">
                                <h2>Order ID: 3354654654526</h2>
                                <span class="order-meta-wrap">
                                <span class="order-meta">
                                    Order date: <strong className="fw-semibold">Feb 16, 2022</strong>
                                </span>
                                <span class="order-meta-2">
                                  <img src="/img/vector/vector-28.svg" alt="vector"/>  Estimated delivery: <strong
                                    className="fw-semibold">May 16, 2022</strong>
                                </span>
                            </span>
                            </div>
                        </button>
                    </h2>
                    <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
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
                                <div class="order-product">
                                    <div class="product-left">
                                    <div class="product-thumb">
                                            <img src="/img/thumb/thumb-37.png" alt="thumb"/>
                                        </div>
                                        <div class="product-meta-wrap">
                                            <div class="product-title">
                                                <p>Justar J700 0W-20</p>
                                            </div>
                                            <div class="product-tag">
                                                <p class="tag-1">
                                                    4 litters
                                                </p>
                                                <p class="tag-2">
                                                    Fully Synthetic
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="product-right">
                                        <div class="product-price">
                                            <p>
                                                ৳4,000
                                            </p>
                                        </div>
                                        <div class="product-quantity">
                                            <p>
                                                Qty: 02
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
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

                    </div>
                </div>
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapseTwo" aria-expanded="true" aria-controls="collapseTwo">
                            <div class="d-flex flex-column">
                                <h2>Order ID: 3354654654526</h2>
                                <span class="order-meta-wrap">
                                <span class="order-meta">
                                    Order date: <strong className="fw-semibold">Feb 16, 2022</strong>
                                </span>
                                <span class="order-meta-2">
                                  <img src="/img/vector/vector-28.svg" alt="vector"/>  Estimated delivery: <strong
                                    className="fw-semibold">May 16, 2022</strong>
                                </span>
                            </span>
                            </div>
                        </button>
                    </h2>
                    <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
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
                                <div class="order-product">
                                    <div class="product-left">
                                        <div class="product-thumb">
                                            <img src="/img/thumb/thumb-37.png" alt="thumb"/>
                                        </div>
                                        <div class="product-meta-wrap">
                                            <div class="product-title">
                                                <p>Justar J700 0W-20</p>
                                            </div>
                                            <div class="product-tag">
                                                <p class="tag-1">
                                                    4 litters
                                                </p>
                                                <p class="tag-2">
                                                    Fully Synthetic
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="product-right">
                                        <div class="product-price">
                                            <p>
                                                ৳4,000
                                            </p>
                                        </div>
                                        <div class="product-quantity">
                                            <p>
                                                Qty: 02
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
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

                    </div>
                </div>
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapseThree" aria-expanded="true" aria-controls="collapseThree">
                            <div class="d-flex flex-column">
                                <h2>Order ID: 3354654654526</h2>
                                <span class="order-meta-wrap">
                                <span class="order-meta">
                                    Order date: <strong className="fw-semibold">Feb 16, 2022</strong>
                                </span>
                                <span class="order-meta-2">
                                  <img src="/img/vector/vector-28.svg" alt="vector"/>  Estimated delivery: <strong
                                    className="fw-semibold">May 16, 2022</strong>
                                </span>
                            </span>
                            </div>
                        </button>
                    </h2>
                    <div id="collapseThree" class="accordion-collapse collapse " data-bs-parent="#accordionExample">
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
                                <div class="order-product">
                                    <div class="product-left">
                                    <div class="product-thumb">
                                            <img src="/img/thumb/thumb-37.png" alt="thumb"/>
                                        </div>
                                        <div class="product-meta-wrap">
                                            <div class="product-title">
                                                <p>Justar J700 0W-20</p>
                                            </div>
                                            <div class="product-tag">
                                                <p class="tag-1">
                                                    4 litters
                                                </p>
                                                <p class="tag-2">
                                                    Fully Synthetic
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="product-right">
                                        <div class="product-price">
                                            <p>
                                                ৳4,000
                                            </p>
                                        </div>
                                        <div class="product-quantity">
                                            <p>
                                                Qty: 02
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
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

                    </div>
                </div>
            </div>
        </div>
    );
}