"use client";
import Link from "next/link";
import {useState} from "react";
import { useRouter} from "next/navigation";
import { useStore } from "@/context/StoreContext";

const StoreHeader = () => {
    const { session, setSession } = useStore();
    const {cart,  updateItemQuantity} = useStore();
    const [amount, setAmount] = useState(0);
    const router = useRouter();

    const increaseAmount = () => {
        setAmount(prevAmount => prevAmount + 1);
    };

    const decreaseAmount = () => {
        setAmount(prevAmount => (prevAmount > 0 ? prevAmount - 1 : 0));
    };

    const logout = async () => {
        const res = await fetch("/api/auth/logout", {
            method: "POST",
        });

        if (res.ok) {
            setSession(null);
            router.push("/store/login");
        }
    }

    return (
        <>
            <header className="header-section header-2">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3">
                            <a href="/" className="header-logo">
                                <img src="/img/logo/logo.svg" alt="logo"/>
                            </a>
                        </div>
                        <div className="col-xl-9 d-flex justify-content-end align-items-center">
                            <div className="store-header-search p-r-50">
                                <input type="search" placeholder="search"/>
                                <button className="search-btn" type="submit">
                                    <img src="/img/vector/vector-12.svg" alt=""/>
                                </button>
                            </div>
                            <div className="header-menu p-r-50">
                                <ul>
                                    <li>
                                        <Link href="/">
                                            Home
                                        </Link>
                                    </li>

                                    <li>
                                        <Link href="/about">
                                            About Us
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-cart p-r-50">
                                <button className="cart-btn"  type="button" data-bs-toggle="modal"
                                        data-bs-target="#cartModal">
                                    <img src="/img/vector/vector-18.svg" alt="Cart"/>
                                    {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
                                </button>
                            </div>

                            <div className="profile-btn">
                                {
                                    session ? (
                                        <>
                                        <Link href="/store/dashboard">
                                            <img src="/img/vector/vector-19.svg" alt="vector"/>
                                        </Link>

                                        <button onClick={logout}>Logout</button></>
                                    ) : (
                                        <Link href="/store/login">
                                            <img src="/img/vector/vector-19.svg" alt="vector"/>
                                        </Link>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="modal fade" id="cartModal" tabIndex="-1" aria-labelledby="cartModalLabel"
                 aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content cart-modal-content">
                        <div className="cart-modal-header">
                            <h1 className="cart-modal-title" id="exampleModalLabel">Your Cart</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"
                                    aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className="cart-layout">
                            {cart.length === 0 ? (
                                    <p className="empty-cart">Your cart is empty</p>
                                ) : (
                                    cart.map((item) => (
                                        <div className="cart-item" key={item.id}>
                                            <div className="product-thumb">
                                                <img src={item.img_url|| "/img/thumb/thumb-37.png"} alt={item.name} />
                                            </div>
                                            <div className="cart-product-content-wrap">
                                                <div className="product-name">
                                                    <p>{item.name}</p>
                                                </div>
                                                <div className="product-price">
                                                    <span>৳{item.price}</span>
                                                </div>
                                                <div className="product-amount">
                                                    <button className="minus-btn" onClick={() => updateItemQuantity(item.product_id, item.quantity - 1)}><i class="fa-solid fa-minus"></i></button>
                                                    <span>{item.quantity}</span>
                                                    <button onClick={() => updateItemQuantity(item.product_id, item.quantity + 1)}>
                                                        <i class="fa-solid fa-plus"></i>
                                                    </button>
                                                </div>
                                            </div>
                                            
                                        </div>
                                    ))
                                )}
                                
                            </div>
                            <div className="cart-subtotal-wrap">
                                <span>Subtotal</span> <p>৳{
                                    (cart.reduce((acc, item) => acc + item.price * item.quantity, 0)).toLocaleString("en-US")
                                    }</p>
                            </div>
                        </div>

                        <div className="modal-footer cart-modal-footer">
                            <button type="button" className="cart-btn-1" data-bs-dismiss="modal">Continue
                                Shopping
                            </button>
                            <button type="button" className="cart-btn-2" data-bs-dismiss="modal"
                                    onClick={() => router.push("/store/checkout")}
                            >Checkout Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default StoreHeader;
