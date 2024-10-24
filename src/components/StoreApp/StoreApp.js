import React from 'react';

const StoreApp = () => {
    return (
        <>
            <div className="store-app-wrapper p-b-65">
                <section className="store-app-banner">
                    <div className="container">
                        <div className="row p-b-25">
                            <div className="col-xl-12">
                                <div className="store-banner">
                                    <img src="/img/thumb/thumb-40.png" alt="banner"/>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xl-4">
                                <div className="store-app-side-bar">
                                    <div className="sidebar-thumb m-b-25">
                                        <img src="/img/thumb/thumb-42.png" alt="thumb"/>
                                    </div>
                                    <div className="sidebar-product-filter-wrapper">
                                        <div className="sidebar-product-filter-wrap">
                                            <div className="product-filter-title">
                                                <h3>
                                                    Availability
                                                </h3>
                                            </div>
                                            <div className="sidebar-product-filter">
                                                <div className="product-filter">
                                                    <input type="checkbox" id="in-stock"/>
                                                    <label htmlFor="in-stock">
                                                        In Stock (09)
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id=" Out of stock "/>
                                                    <label htmlFor=" Out of stock ">
                                                        Out of stock (3)
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="sidebar-product-filter-wrap">
                                            <div className="product-filter-title">
                                                <h3>
                                                    Product Category
                                                </h3>
                                            </div>
                                            <div className="sidebar-product-filter">
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Fully Synthetic"/>
                                                    <label htmlFor="Fully Synthetic">
                                                        Fully Synthetic
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Semi Synthetic"/>
                                                    <label htmlFor="Semi Synthetic">
                                                        Semi Synthetic
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Mineral"/>
                                                    <label htmlFor="Mineral">
                                                        Mineral
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="sidebar-product-filter-wrap">
                                            <div className="product-filter-title">
                                                <h3>
                                                    Product Type
                                                </h3>
                                            </div>
                                            <div className="sidebar-product-filter">
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Car Engine Oils"/>
                                                    <label htmlFor="Car Engine Oils">
                                                        Car Engine Oils
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Motorcycle Engine Oils"/>
                                                    <label htmlFor="Motorcycle Engine Oils">
                                                        Motorcycle Engine Oils
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Bus/ Truck Engine Oils"/>
                                                    <label htmlFor="Bus/ Truck Engine Oils">
                                                        Bus/ Truck Engine Oils
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Generator Engine Oils"/>
                                                    <label htmlFor="Generator Engine Oils">
                                                        Generator Engine Oils
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default StoreApp;