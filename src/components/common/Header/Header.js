"use client";
import { useState } from "react";
import Link from "next/link";
import Home from "@/app/page";

const Header = ( { pathname }) => {
    return (
        <>
            <header className="header-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3">
                            <Link href="/" className="header-logo">
                                <img src="/img/logo/logo.svg" alt="logo" loading="lazy" />
                            </Link>
                        </div>
                        <div className="col-xl-9 d-flex justify-content-end align-items-center">
                            <div className="header-menu p-r-50">
                                <ul>
                                    <li className={pathname === "/" ? "active" : ""}>
                                        <Link href="/" >
                                            Home
                                        </Link>
                                    </li>
                                    <li className={pathname === "/team" ? "active" : ""}>
                                        <Link href="/team" >
                                            Our Team
                                        </Link>
                                    </li>
                                    <li className={pathname === "/catalogues" ? "active" : ""}>
                                        <Link href="/catalogues" >
                                            Catalogues
                                        </Link>
                                    </li>
                                    <li className={pathname === "/about" ? "active" : ""}>
                                        <Link href="/about" >
                                            About Us
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div className="header-search p-r-50">
                                <button>
                                    <img src="/img/vector/vector-12.svg" alt="vector" loading="lazy" />
                                </button>
                            </div>
                            <div className="header-btn">
                                <Link href="/store">
                                    <span>
                                         Visit Store
                                    </span>

                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Header;
