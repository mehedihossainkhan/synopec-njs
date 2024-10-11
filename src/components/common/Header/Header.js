import Link from "next/link";
import Home from "@/app/page";

const Header = () => {
    return (
        <>
            <header className="header-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3">
                            <a href="/" className="header-logo">
                                <img src="/img/logo/logo.svg" alt="logo"/>
                            </a>
                        </div>
                        <div className="col-xl-9 d-flex justify-content-end align-items-center">
                            <div className="header-menu p-r-50">
                                <ul>
                                    <li className="active">
                                        <a href="/">
                                            Home
                                        </a>
                                    </li>
                                    <li>
                                        <a href="/team">
                                            Our Team
                                        </a>
                                    </li>
                                    <li>
                                        <a href="/catalogues">
                                            Catalogues
                                        </a>
                                    </li>
                                    <li>
                                        <a href="/about">
                                            About Us
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-search p-r-50">
                                <button>
                                    <img src="/img/vector/vector-12.svg" alt="vector"/>
                                </button>
                            </div>
                            <div className="header-btn">
                                <a href="#">
                                    Visit Store
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Header;