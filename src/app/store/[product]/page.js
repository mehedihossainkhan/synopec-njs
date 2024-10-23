'use client';
// /store/[:product]

export default function Page({params}){
    return (
        <div>
            <h1>Product Page</h1>
            <p>{params.product}</p>
        </div>
    )
}