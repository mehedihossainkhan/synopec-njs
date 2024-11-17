'use client';
import {useState, useEffect, Suspense} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/context/StoreContext";

function ProductPage() {
    const [product, setProduct] = useState(null);
    const { cart, updateItemQuantity, addItemToCart } = useStore();
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [productId, setProductId] = useState(null);
    const searchParams = useSearchParams();
    const [error, setError] = useState(null)
    useEffect(() => {
        const id = searchParams.get('id');
        setProductId(id);
    }, []);

    useEffect(() => {
        if (!productId) return;
        
        setLoading(true);
        fetch(`/api/store/getproductbyid?id=${productId}`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setProduct(data.product);
                }

                if (!data.success) {
                    setError(data.message);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching product:", error);
                setLoading(false);
            });
    }, [productId]);
    
    return (
        <>
            {
                loading && <div>Loading...</div>
            }
            {
                error && <div>{error}</div>
            }
            {product && (
            <div className="product-single-template p-t-65">
                <section className="product-details-section">
                    <div className="container">
                        <div className="row m-b-20">
                            <div className="col-xl-5">
                                <div className="product-single-thumb-wrap single-card-layout">
                                    <div className="product-single-main-thumb">
                                        <img src={product.img_url} alt="thumb" loading="lazy"/>
                                    </div>
                                    <div className="product-single-sub-thumb">
                                        <div className="sub-thumb">
                                            <img src={product.img_url} alt="" loading="lazy"/>
                                        </div>
                                        <div className="sub-thumb">
                                            <img src={product.img_url} alt="" loading="lazy"/>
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
                                            {
                                                product.discount ? product.price : ''
                                            }
                                        </span>
                                        <p>
                                            {
                                                product.discount ? product.price - product.discount : product.price
                                            } tk
                                        </p>
                                    </div>
                                    <div className="product-single-btn-wrap">
                                        <div className="cart-btn-wrap">
                                            <div className="cart-inc-dec">
                                                <button className="button-dec"
                                                    onClick={() => updateItemQuantity (product.product_id, cart.find(item => item.product_id === product.product_id)?.quantity - 1)}
                                                >-</button>
                                                <span>{
                                                        cart.find(item => item.product_id === product.product_id)?.quantity || 0
                                                    }</span>
                                                <button className="button-inc"
                                                    onClick={() => {
                                                        if (cart.find(item => item.product_id === product.product_id)) {
                                                            updateItemQuantity (product.product_id, cart.find(item => item.product_id === product.product_id)?.quantity + 1)
                                                            
                                                        } else {
                                                            addItemToCart({
                                                                product_id: product.product_id,
                                                                name: product.name,
                                                                img_url: product.img_url,
                                                                price: product.price,
                                                            
                                                            })
                                                        }
                                                    }
                                                }

                                                disabled= {
                                                    product.instock === false
                                                }
                                                >+</button>
                                            </div>
                                            <div className="add-to-cart-2">
                                                <button
                                                    onClick={() => {
                                                        if (cart.find(item => item.product_id === product.product_id)) {
                                                            updateItemQuantity (product.product_id, cart.find(item => item.product_id === product.product_id)?.quantity + 1)
                                                            
                                                        } else {
                                                            addItemToCart({
                                                                product_id: product.product_id,
                                                                name: product.name,
                                                                img_url: product.img_url,
                                                                price: product.price,
                                                            
                                                            })
                                                        }

                                                    }} disabled= { product.instock === false}
                                                >
                                                    {
                                                        product.instock ? (
                                                            <>
                                                                <img src="/img/vector/vector-20.svg" alt="thumb" loading="lazy"/>
                                                                Add to Cart
                                                            </>
                                                        ) : 'Out of Stock'
                                                    }
                                                </button>
                                            </div>
                                        </div>
                                        <div className="product-add-to-cart-btn">
                                            <button
                                                onClick={() => router.push(`/store/checkout`)}
                                            >Buy Now</button>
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
                                            <h4 className="m-b-0 ">{product.name} {product.type}</h4>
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
                                                {
                                                    product.product_data.map((data, index) => (
                                                        <tr className="table-data-wrap" key={index}>
                                                            <td>{data.name}</td>
                                                            <td>{data.method}</td>
                                                            <td>{data.results}</td>
                                                        </tr>
                                                    ))
                                                }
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
                                            <h4 className="m-b-0 p-l-20 p-r-20">
                                                {product.name} {product.type} meets the performance
                                                requirements of the following industry and OEM specifications:
                                            </h4>
                                        </div>
                                        <div className="types-of-specifications">
                                            {
                                                product.product_specification.map((spec, index) => (
                                                    <>
                                                        <div className="specifications">
                                                            <p>
                                                                {spec.name}
                                                            </p>
                                                        </div>
                                                        <div className="specifications">
                                                            <p>
                                                                {spec.value.split(';').map((value, index, array) => (  
                                                                    <>
                                                                        {value}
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
                                                ))
                                            }
                                            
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

export default function Page() {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <ProductPage />
      </Suspense>
    );
  }