'use client'
import { useState } from "react";

const ProductForm = () => {
    const [product, setProduct] = useState({
        name: "",
        description: "",
        application: "",
        price: 0,
        discount: 0,
        capacity: "",
        category: "",
        type: "",
        instock: true,
        img_url: "/img/thumb/",
    });
    const [loading, setLoading] = useState(false);
    const [productData, setProductData] = useState([
        { name: "", method: "", results: "" },
        
    ]);

    const EngineOilPreset = [
        { name: "Kinematic viscosity @40°C , mm²/s", method: "ASTM D445", results: "" },
        { name: "Kinematic viscosity @100°C , mm²/s", method: "ASTM D445", results: "" },
        { name: "Viscosity index", method: "ASTM D2270", results: "" },
        { name: "Low Temperature Pumpability(MRV) @-40°C, mPa.s", method: "ASTM D4684", results: "" },
        { name: "Pour point, °C", method: "ASTM D97", results: "" },
        { name: "Flash point (COC), °C", method: "ASTM D92", results: "" },
        { name: "Density @15°C, kg/l", method: "ASTM D4052", results: "" }
    ]

    const BikeOilPreset = [
        { name: "SAE grade", method: "", results: "" },
        { name: "Kinematic viscosity, cSt @ 100°C", method: " ASTM D 445", results: "" },
        { name: "CCS, CP @ -25°C", method: "ASTM D5293", results: "" },
        { name: "MRV, CP @ -30°C", method: "ASTM D4684", results: "" },
        { name: "High-temperature, high-shear viscosity (HTHS), CP @ 150°C", method: "ASTM D4683", results: "" },
        { name: "Total base number, mg KOH/g", method: "ASTM D 2896", results: "" },
        { name: "Pour point, C", method: "ASTM D 97", results: "" },
        { name: "Flash point (COC), C", method: "ASTM D 92", results: "" },
    ]
    const [productSpecifications, setProductSpecifications] = useState([{ name: "", value: "" }]);

    const handleProductChange = (e) => {
        const { name, value } = e.target;
        setProduct((prev) => ({
            ...prev,
            [name]: name === "instock" ? e.target.checked : value,
        }));
    };

    const handleProductDataChange = (index, e) => {
        const { name, value } = e.target;
        const updatedData = [...productData];
        updatedData[index][name] = value;
        setProductData(updatedData);
    };

    const handleProductSpecificationChange = (index, e) => {
        const { name, value } = e.target;
        const updatedSpecifications = [...productSpecifications];
        updatedSpecifications[index][name] = value;
        setProductSpecifications(updatedSpecifications);
    };

    const addProductData = () => setProductData([...productData, { name: "", method: "", results: "" }]);
    const addProductSpecification = () => setProductSpecifications([...productSpecifications, { name: "", value: "" }]);

    const applyPreset = (preset) => setProductData([...preset]);

    const resetProductData = () => setProductData([{ name: '', method: '', results: '' }]);

    const removeProductData = (index) => {
        const updatedData = productData.filter((_, i) => i !== index);
        setProductData(updatedData);
    };

    const removeProductSpecification = (index) => {
        const updatedSpecifications = productSpecifications.filter((_, i) => i !== index);
        setProductSpecifications(updatedSpecifications);
    };

    const submitProduct = async (payload) => {
        setLoading(true);
        // Send the payload to the server
        try {
            const response = await fetch("/api/admin/product/addnew", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });
            if (response.ok) {
                console.log("Product added successfully");
                alert("Product added successfully");
            }
        } catch (error) {
            console.error("Error adding product", error);
            alert("Error adding product");
        }
        setLoading(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            ...product,
            product_data: productData,
            product_specifications: productSpecifications,
        };
        console.log(payload);
        // Send the payload to the server
        submitProduct(payload);
    };

    return (
        <form onSubmit={handleSubmit} className=" dashboard-card-wrap m-b-20">
            <h2>Product Information</h2>

            <div className="mb-3">
                <label htmlFor="name" className="form-label text-black">Name</label>
                <input type="text" id="name" name="name" className="form-control" value={product.name} onChange={handleProductChange} required />
            </div>

            <div className="mb-3">
                <label htmlFor="description" className="form-label text-black">Description</label>
                <textarea id="description" name="description" className="form-control" value={product.description} onChange={handleProductChange} required />
            </div>

            <div className="mb-3">
                <label htmlFor="application" className="form-label text-black">Application</label>
                <textarea id="application" name="application" className="form-control" value={product.application} onChange={handleProductChange} required />
            </div>

            <div className="row">
                <div className="col-md-6 mb-3">
                    <label htmlFor="price" className="form-label text-black">Price</label>
                    <input type="number" id="price" name="price" className="form-control" value={product.price} step="0.01" onChange={handleProductChange} required />
                </div>

                <div className="col-md-6 mb-3">
                    <label htmlFor="discount" className="form-label text-black">Discount</label>
                    <input type="number" id="discount" name="discount" className="form-control" value={product.discount} step="0.01" onChange={handleProductChange} />
                </div>
            </div>

            <div className="mb-3">
                <label htmlFor="capacity" className="form-label text-black">Capacity</label>
                <input type="text" id="capacity" name="capacity" className="form-control" value={product.capacity} onChange={handleProductChange} required />
            </div>

            <div className="mb-3">
                <label htmlFor="category" className="form-label text-black">Category</label>
                <select
                    id="category"
                    name="category"
                    className="form-select"
                    value={product.category}
                    onChange={handleProductChange}
                    required
                >
                    <option value="">Select a category</option>
                    <option value="Fully Synthetic">Fully Synthetic</option>
                    <option value="Semi Synthetic">Semi Synthetic</option>
                    <option value="Mineral">Mineral</option>
                </select>
                </div>

            <div className="mb-3">
                <label htmlFor="type" className="form-label text-black">Type</label>
                <select
                    id="type"
                    name="type"
                    className="form-select"
                    value={product.type}
                    onChange={handleProductChange}
                    required
                >
                    <option value="">Select a type</option>
                    <option value="Car Engine Oils">Car Engine Oils</option>
                    <option value="Motorcycle Engine Oils">Motorcycle Engine Oils</option>
                    <option value="Bus/ Truck Engine Oils">Bus/ Truck Engine Oils</option>
                    <option value="Generator Engine Oils">Generator Engine Oils</option>
                </select>
            </div>

            <div className="mb-3 form-check">
                <input type="checkbox" id="instock" name="instock" className="form-check-input " checked={product.instock} onChange={handleProductChange} />
                <label htmlFor="instock" className="form-check-label text-black">In Stock</label>
            </div>

            <div className="mb-3">
                <label htmlFor="img_url" className="form-label text-black">Image URL</label>
                <input type="text" id="img_url" name="img_url" className="form-control" value={product.img_url} onChange={handleProductChange} required />
            </div>

            <h2>Product Data</h2>
            <div className="d-flex m-b-20 justify-content-center ">
                <button type="button" className="btn btn-danger" onClick={() => applyPreset(BikeOilPreset)}>Bike Oil Preset</button>
                <button type="button" className="btn btn-danger m-l-20" onClick={() => applyPreset(EngineOilPreset)}>Car Oil Preset</button>
                <button type="button" className="btn btn-danger m-l-20" onClick={resetProductData}>Reset</button>
            </div>
            {productData.map((data, index) => (
                <div key={index} className="mb-3">
                    <p><strong>Product Specification { index+1}</strong> <button type="button" className="m-l-40 btn btn-danger" onClick={() => removeProductData(index)}>Remove</button></p>
                    <input type="text" name="name" placeholder="Data Name" className="form-control mb-2" value={data.name} onChange={(e) => handleProductDataChange(index, e)} />
                    <input type="text" name="method" placeholder="Method" className="form-control mb-2" value={data.method} onChange={(e) => handleProductDataChange(index, e)} />
                    <input type="text" name="results" placeholder="Results" className="form-control" value={data.results} onChange={(e) => handleProductDataChange(index, e)} />
                </div>
            ))}
            <button type="button" className="btn btn-secondary mb-3" onClick={addProductData}>Add Product Data</button>

            <h2>Product Specifications</h2>
            {productSpecifications.map((spec, index) => (
                <div key={index} className="mb-3">
                    <div className="row">
                        <div className="col-md-6">
                            
                            <input type="text" name="name" placeholder="Specification Name" className="form-control mb-2" value={spec.name} onChange={(e) => handleProductSpecificationChange(index, e)} />
                        </div>
                        <div className="col-md-6">
                            <textarea name="value" placeholder="Value" className="form-control" value={spec.value} onChange={(e) => handleProductSpecificationChange(index, e)} />
                        </div>
                    </div>
                </div>
            ))}
            <button type="button" className="btn btn-secondary mb-3" onClick={addProductSpecification}>Add Specification</button>

            <div className="mb-3">
                <button type="submit" className="btn btn-danger" 
                    disabled={loading}
                >{
                    loading ? "Adding Product..." : "Add Product"
                }</button>
            </div>

        </form>
    );
};

export default ProductForm;
