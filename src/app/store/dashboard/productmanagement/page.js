'use client'

import { useState } from 'react';

export default function AdminProducts() {
    const [category, setCategory] = useState('');
    const [type, setType] = useState('');

    

    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
    }

    const handleTypeChange = (e) => {
        setType(e.target.value);
    }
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
        </>
    );
}