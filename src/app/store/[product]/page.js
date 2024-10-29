'use client';
import {useState, useEffect} from "react";
export default function Page({params}) {
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch(`/api/store/getproductbyid?id=${params.product}`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setProduct(data.product);
                    console.log(data.product);
                }
            });
    }, []);
    
    return (
        <>
            {product && (
            <div className="product-single-template p-t-65">
                <section className="product-details-section">
                    <div className="container">
                        <div className="row m-b-20">
                            <div className="col-xl-5">
                                <div className="product-single-thumb-wrap single-card-layout">
                                    <div className="product-single-main-thumb">
                                        <img src={product.img_url} alt="thumb"/>
                                    </div>
                                    <div className="product-single-sub-thumb">
                                        <div className="sub-thumb">
                                            <img src={product.img_url} alt=""/>
                                        </div>
                                        <div className="sub-thumb">
                                            <img src={product.img_url} alt=""/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-7">
                                <div className="product-single-content-wrap single-card-layout">
                                    <div className="product-single-common-title ">
                                        <h2>
                                            {product.name}
                                        </h2>
                                    </div>
                                    <div className="product-single-tag-wrap">
                                        <div className="product-single-tag">
                                            <p>
                                                {product.capacity}
                                            </p>
                                        </div>
                                        <div className="product-single-tag">
                                            <p>
                                                {product.category}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="product-single-description">
                                        <p>
                                            Product Description
                                        </p>
                                        <span>
                                                {product.description}
                                        </span>
                                    </div>
                                    <div className="product-price">
                                        <span className="discounted">
                                            750 tk
                                        </span>
                                        <p>
                                            {product.price} tk
                                        </p>
                                    </div>
                                    <div className="product-single-btn-wrap">
                                        <div className="cart-btn-wrap">
                                            <div className="cart-inc-dec">
                                                <button className="button-dec">-</button>
                                                <span>0</span>
                                                <button className="button-inc">+</button>
                                            </div>
                                            <div className="add-to-cart-2">
                                                <button>
                                                    <img src="/img/vector/vector-20.svg" alt="thumb"/>
                                                    Add to Cart
                                                </button>
                                            </div>
                                        </div>
                                        <div className="product-add-to-cart-btn">
                                            <button>Buy Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xl-12 m-b-20">
                                <div className="product-single-aplication single-card-layout">
                                    <div className="product-single-common-title m-b-35">
                                        <h2>
                                            Applications
                                        </h2>
                                    </div>
                                    <div className="product-single-aplication-description">
                                        <p>
                                            {product.application}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-12 m-b-20">
                                <div className="single-typical-data single-card-layout">
                                    <div className="product-single-common-title m-b-35">
                                        <h2>
                                            Typical data
                                        </h2>
                                    </div>
                                    <div className="typical-data-table-wrap">
                                        <div className="table-title">
                                            <h4>Sinopec Justar J700 C3/SP 52-30 Engine Oil</h4>
                                        </div>
                                        <div>
                                            <table>
                                                <thead>
                                                <tr className="types-of-data">
                                                    <th>Properties</th>
                                                    <th>Method</th>
                                                    <th>Results</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                <tr className="table-data-wrap">
                                                    <td>Kinematic viscosity@40°C, mm²/s</td>
                                                    <td>ASTM D445</td>
                                                    <td>69.70</td>
                                                </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="col-xl-12">
                                <div className="single-specifications single-card-layout">
                                    <div className="product-single-common-title m-b-35">
                                        <h2>
                                            Industry and OEM specifications
                                        </h2>
                                    </div>
                                    <div className="specifications-table-wrap">
                                        <div className="table-title">
                                            <h4>
                                                SINOPEC JUSTAR J700 C3/SP 5W-30 Engine Oil meets the performance
                                                requirements of the following industry and OEM specifications:
                                            </h4>
                                        </div>
                                        <div className="types-of-specifications">
                                            {
                                                product.api_service_classnamification && (
                                                    <>
                                                        <div className="specifications">
                                                            <p>
                                                                API Service classNameification
                                                            </p>
                                                        </div>
                                                        <div className="specifications">
                                                            <p>
                                                                {product.api_service_classnamification}
                                                            </p>
                                                        </div>
                                                    </>
                                                )}
                                            {
                                                product.acea_classnamification && (
                                                    <>
                                                        <div className="specifications">
                                                            <p>
                                                            ACEA classNameification
                                                            </p>
                                                        </div>
                                                        <div className="specifications">
                                                            <p>
                                                                {product.acea_classnamification}
                                                            </p>
                                                        </div>
                                                    </>

                                            )}
                                            {
                                                product.oem_specifications && (
                                                    <>
                                                        <div className="specifications">
                                                            <p>
                                                                OEM Specifications
                                                            </p>
                                                        </div>
                                                        <div className="specifications">
                                                            <p>
                                                                {product.oem_specifications.split(';').map((spec, index, array) => (
                                                                    <>
                                                                        {spec}
                                                                        {index < array.length - 1 && (
                                                                            <>
                                                                                ;<br />
                                                                            </>
                                                                        )}
                                                                    </>
                                                                ))}
                                                            </p>
                                                        </div>
                                                    </>
                                            )}
                                            
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </section>
            </div>
            )}
        </>
    )
}