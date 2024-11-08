'use client'

import { useState, useEffect } from 'react';
import Loading from "@/components/common/Loading/Loading";

const Product = ({ product }) => {
    const [price, setPrice] = useState(product.price);
    const [discount, setDiscount] = useState(product.discount);
    const [instock, setInstock] = useState(product.instock);
    const [loading, setLoading] = useState(false);

    const updateProduct = async () => {
        setLoading(true);
        if (price === product.price && discount === product.discount && instock === product.instock) {
            setLoading(false);
            alert("No changes to update");
            return;
        }
        // check if price and discount are number
        if (isNaN(price) || isNaN(discount)) {
            alert("Price and discount must be numbers");
            setLoading(false);
            return;
        }

        if (price < 0 || discount < 0) {
            alert("Price and discount must be greater than or equal to 0");
            setLoading(false);
            return;
        }

        if (price < discount) {
            alert("Discount cannot be greater than price");
            setLoading(false);
            return;
        }


        try {
            const response = await fetch(`/api/admin/product/updateproduct`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    product_id: product.product_id,
                    price: price,
                    discount: discount,
                    instock: instock === 'true',
                }),
            });
            const data = await response.json();
            if (response.ok) {
                alert("Product updated successfully");
                window.location.reload();
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("Failed to update product:", error);
            alert("Failed to update product");
        }
        setLoading(false);
    }


    const handlePriceChange = (e) => {
        setPrice(
            parseInt(e.target.value) || null
        );
    }

    const handleDiscountChange = (e) => {
        setDiscount(
            parseInt(e.target.value) || null
        );
    }

    return (
        <> 
            <div className="accordion-item" key={product.product_id}>
                <h2 className='accordion-header'>
                    <button className="accordion-button" type="button" data-bs-toggle="collapse"
                            data-bs-target={`#collapse-${product.product_id}`} aria-expanded="false" aria-controls={`collapse-${product.product_id}`}>
                        <div className='row'>
                            <div className='col-xl-2'>
                                <img src={product.img_url} alt={product.name} className='img-fluid'/>
                            </div>
                            <div className='col-xl-8'>
                                <div className='product-category m-b-20'>{product.name}</div>
                                <div className='product-name'>{product.category} - {product.type}</div>
                                <div className='product-name'>In Stock: {
                                        product.instock ? 'Yes' : 'No'
                                    }</div>
                            </div>
                            
                        </div>
                    </button>

                </h2>
                <div id={`collapse-${product.product_id}`} className="accordion-collapse collapse " data-bs-parent="#accordionExample">
                    <div className="order-accord-body">
                        <div className="order-summery">
                            <h3>
                                Product Information
                            </h3>

                            <div className="order-summery-item">
                                <div className="subtotal">
                                    <p>Price </p>
                                    <span>৳ {
                                        (product.price).toLocaleString("en-US")
                                    }</span>
                                </div>
                                <div className="subtotal">
                                    <p>Discount </p>
                                    <span>৳ {
                                        (product.discount ? product.discount : 0).toLocaleString("en-US")
                                    }</span>
                                </div>
                                <div className="subtotal">
                                    <p>Product Created At </p>
                                    <span>{
                                        new Date(product.createdat).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })
                                    }</span>
                                </div>
                                <div className="subtotal">
                                    <p>Product Updated At </p>
                                    <span>{
                                        new Date(product.updatedat).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })
                                    }</span>
                                </div>
                            </div>

                        </div>
                        <div className="order-summery">
                            <h3>
                                Update Information
                            </h3>

                            <div className="order-summery-item">
                                <div className="row">
                                    <div className="col-xl-4">
                                        <div className="form-floating">
                                            <input type="number" className="form-control" id="floatingInput" value={price}
                                                onChange={handlePriceChange} min={0}
                                            placeholder="Price"/>
                                            <label htmlFor="floatingInput">Price</label>
                                        </div>
                                    </div>
                                    <div className="col-xl-4">
                                        <div className="form-floating">
                                            <input type="number" className="form-control" id="floatingInput" value={discount}
                                                onChange={handleDiscountChange} min={0}
                                            placeholder="Discount"/>
                                            <label htmlFor="floatingInput">Discount</label>
                                        </div>
                                    </div>
                                    <div className="col-xl-4">
                                        <div className="form-floating">
                                            <select className="form-select" id="floatingSelect" value={instock} onChange={(e) => setInstock(e.target.value)}>
                                                <option value="true">In Stock</option>
                                                <option value="false">Out of Stock</option>
                                            </select>
                                            <label htmlFor="floatingSelect">Stock Status</label>
                                        </div>
                                    </div>

                                    <div className='col-xl-12 d-flex justify-content-center p-t-20 m-b-40'>
                                        <button className='btn btn-danger'
                                                onClick={updateProduct} disabled={loading}
                                        >
                                            Update Product Information
                                        </button>
                                    </div>
                                    
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};


export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('');
    const [type, setType] = useState('');
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const pageSize = 10;
    const [pagination, setPagination] = useState({
        totalPages: 1,
        totalProducts: 0,
    });

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await fetch(`/api/admin/product/getallproduct?category=${category}&type=${type}&page=${page}&pageSize=${pageSize}`);
            const data = await response.json();
            if (response.ok) {
                setProducts(data.products);
                setPagination(data.pagination);
            } else {
                setProducts([]);
            }

        } catch (error) {
            console.error("Failed to fetch products:", error);
        }
        setLoading(false);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
    }

    const handleTypeChange = (e) => {
        setType(e.target.value);
    }

    useEffect(() => {
        fetchProducts();
    }, [category, type, page, pageSize]);

    return (
        <>
            <div className='dashboard-card-wrap m-b-20'>
                <h2>Product Management</h2>
                <div className='row'>

                    <div className='col-xl-6'>
                        <div className="form-floating">
                            <select className="form-select outline-none" id="floatingProductCategory" value={category} onChange={handleCategoryChange}>
                                <option value="">All</option>
                                <option value="Fully Synthetic">Fully Synthetic</option>
                                <option value="Semi Synthetic">Semi Synthetic</option>
                                <option value="Mineral">Mineral</option>
                                
                            </select>
                            <label htmlFor="floatingProductCategory">Product Category</label>
                        </div>
                    </div>
                    <div className='col-xl-6'>
                        <div className="form-floating">
                            <select className="form-select outline-none" id="floatingProductType" value={type} onChange={handleTypeChange}>
                                <option value="">All</option>
                                <option value="Car Engine Oils">Car Engine Oils</option>
                                <option value="Motorcycle Engine Oils">Motorcycle Engine Oils</option>
                                <option value="Bus/ Truck Engine Oils">Bus/ Truck Engine Oils</option>
                                <option value="Generator Engine Oils">Generator Engine Oils</option>
                                
                            </select>
                            <label htmlFor="floatingProductType">Product Type</label>
                        </div>
                    </div>

                    
                    
                </div>
            </div>

            <div className="dashboard-orders ">
                <div className="accordion" id="accordionExample">
                    
                    {
                        !loading && products.length === 0 && <div className="alert alert-info">No products found</div>
                    }
                    {
                        loading && <div className='alert alert-info'>Loading ...</div>
                    }
                    
                    { products.length > 0 &&
                        products.map(product => (
                            <Product product={product} key={product.product_id}/>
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
}