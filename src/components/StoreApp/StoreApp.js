'use client';
import { useEffect, useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { useRouter } from 'next/navigation';
const StoreApp = () => {
    const [products, setProducts] = useState([]);
    const [instock, setInStock] = useState(0);
    const {addItemToCart, cart, updateItemQuantity} = useStore();
    const [totalProducts, setTotalProducts] = useState(0);
    const router = useRouter();
    const [sort, setSort] = useState({
        instock: false,
        outstock: false,
        category: [],
        type: []
    });

    console.log(cart);

    const handleInstockChange = (e) => {
        const value = e.target.checked;
        setSort(prevSort => ({
            ...prevSort,
            instock: value
        }));
    };
    const handleOutstockChange = (e) => {
        const value = e.target.checked;
        setSort(prevSort => ({
            ...prevSort,
            outstock: value
        }));
    };
    const handleCategoryChange = (e) => {
        const category = e.target.id;

        setSort((prevSort) => {
            if (e.target.checked) {
                return {
                    ...prevSort,
                    category: [...prevSort.category, category]
                };
            } else {
                return {
                    ...prevSort,
                    category: prevSort.category.filter((item) => item !== category)
                };
            }
        });
    }
    const handleTypeChange = (e) => {
        const type = e.target.id;
        setSort((prevSort) => {
            if (e.target.checked) {
                return {
                    ...prevSort,
                    type: [...prevSort.type, type]
                };
            } else {
                return {
                    ...prevSort,
                    type: prevSort.type.filter((item) => item !== type)
                };
            }
        });
    }

    const fetchProducts = async () => {
        try {
            const query = new URLSearchParams(sort);
            const response = await fetch(`/api/store/getproducts?${query.toString()}`);
            const data = await response.json();
            if (data.success === false) {
                console.log(data.message);
                return;
            }
            setProducts(data.products);
            setInStock(data.instock);
            setTotalProducts(data.totalProducts);

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, [sort]);

    return (
        <>
            <div className="store-app-wrapper p-b-65">
                <section className="store-app-banner">
                    <div className="container">
                        <div className="row p-b-25 p-t-65">
                            <div className="col-xl-12">
                                <div className="store-banner">
                                    <img src="/img/thumb/thumb-40.png" alt="banner" loading="lazy"/>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xl-3">
                                <div className="store-app-side-bar">
                                    <div className="sidebar-thumb m-b-25">
                                        <img src="/img/thumb/thumb-42.webp" alt="thumb" loading="lazy"/>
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
                                                    <input type="checkbox" id="in-stock"
                                                        onChange={handleInstockChange} checked={sort.instock}
                                                    />
                                                    <label htmlFor="in-stock">
                                                        In Stock ({instock})
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id=" Out of stock "
                                                        onChange={handleOutstockChange} checked={sort.outstock}
                                                    />
                                                    <label htmlFor=" Out of stock ">
                                                        Out of stock ({totalProducts - instock})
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
                                                    <input type="checkbox" id="Fully Synthetic"
                                                        onChange={handleCategoryChange} checked={sort.category.includes('Fully Synthetic')}
                                                    />
                                                    <label htmlFor="Fully Synthetic">
                                                        Fully Synthetic
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Semi Synthetic"
                                                        onChange={handleCategoryChange} checked={sort.category.includes('Semi Synthetic')}
                                                    />
                                                    <label htmlFor="Semi Synthetic">
                                                        Semi Synthetic
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Mineral"
                                                        onChange={handleCategoryChange} checked={sort.category.includes('Mineral')}
                                                    />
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
                                                    <input type="checkbox" id="Car Engine Oils"
                                                        onChange={handleTypeChange} checked={sort.type.includes('Car Engine Oils')}
                                                    />
                                                    <label htmlFor="Car Engine Oils">
                                                        Car Engine Oils
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Motorcycle Engine Oils"
                                                        onChange={handleTypeChange} checked={sort.type.includes('Motorcycle Engine Oils')}
                                                    />
                                                    <label htmlFor="Motorcycle Engine Oils">
                                                        Motorcycle Engine Oils
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Bus/ Truck Engine Oils"
                                                        onChange={handleTypeChange} checked={sort.type.includes('Bus/ Truck Engine Oils')}
                                                    />
                                                    <label htmlFor="Bus/ Truck Engine Oils">
                                                        Bus/ Truck Engine Oils
                                                    </label>
                                                </div>
                                                <div className="product-filter">
                                                    <input type="checkbox" id="Generator Engine Oils"
                                                        onChange={handleTypeChange} checked={sort.type.includes('Generator Engine Oils')}
                                                    />
                                                    <label htmlFor="Generator Engine Oils">
                                                        Generator Engine Oils
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-xl-9">
                                <div className='product-list-wrap'>
                                    {products.length > 0 ? (
                                        products.map((product, index) => (
                                            <div className="product-list-item" key={index} >
                                                <div className="product-list-thumb">
                                                    <img src={product.img_url} alt={product.name} loading="lazy"/>
                                                </div>
                                                <div className="product-list-content" onClick={() =>{
                                                    router.push(`store/product?id=${product.product_id}`);
                                                }}>
                                                    <div className="product-list-title">
                                                        <h4>
                                                            {product.name}
                                                        </h4>
                                                    </div>
                                                    <div className="product-list-category">
                                                        <h5 className='product-capacity'>
                                                            {product.capacity}
                                                        </h5>
                                                        <h5 className='product-type'>
                                                            {product.category}
                                                        </h5>
                                                    </div>
                                                    <div className="product-list-price">
                                                        <h5>
                                                            ৳ {(
                                                                product.discount ? (product.price - product.discount) : product.price
                                                            ).toLocaleString("en-US")}
                                                        </h5>
                                                    </div>
                                                    
                                                </div>
                                                <div className="product-add-to-cart-btn">
                                                {
                                                    (() => {
                                                        const cartItem = cart.find(item => item.product_id === product.product_id);
                                                        return cartItem ? (
                                                        <div className="added-to-cart">
                                                            <button
                                                                onClick={() => {
                                                                    updateItemQuantity(cartItem.product_id, cartItem.quantity - 1);
                                                                }}
                                                            >
                                                                <i className="fa-solid fa-minus"></i>
                                                            </button>
                                                            <span>{cartItem.quantity}</span>
                                                            <button className='plus-btn'
                                                                onClick={() => updateItemQuantity(cartItem.product_id, cartItem.quantity + 1)}
                                                            >
                                                                <i className="fa-solid fa-plus"></i>
                                                            </button>
                                                        </div>
                                                    
                                                        ) : (
                                                            <button className='add-to-cart-btn' onClick={() => addItemToCart(product)}
                                                                disabled={!product.instock}
                                                            >
                                                                {
                                                                    product.instock ? "Add to cart" : "Out of stock"
                                                                }
                                                                
                                                            </button>
                                                        );
                                                    })()
                                                }

                                                </div>
                                            </div>
                                        ))
                                        ) :
                                        <div className="no-product-found">
                                            <h3> No Product Found </h3>
                                        </div>
                                    }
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