import Link from 'next/link';
import Image from 'next/image';

const Footer = ({pathname}) => {


    const headerRoutes = ["/", "/about", "/catalogues", "/team"];
    return (
        <>
            <section className="footer-section m-t-195 p-b-40" style={{backgroundImage: "url('/img/bg/bg-2.png')"}}>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="footer-newsletter">
                                <h4>
                                    Do you have any question?
                                    <br/>
                                    Feel free to contact us
                                </h4>
                                <a href="tel:+88 02 8878781" className="newsletter-number">+88 02 8878781</a>
                                <a href="#" className="newsletter-btn">
                                    Contact Us
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-between ">
                        <div className="col-xl-5">
                            <Link href="/public" className="footer-logo p-b-50">
                                <img
                                    width="317"
                                    src="/img/logo/logo.svg" alt="thumb"
                                />
                            </Link>
                            <p className="footer-desc">
                                Premium products without a premium price, customer service that is
                                second to none. ILD is proud to be the sole distributors of the industry
                                leading Sinopec product.
                            </p>
                        </div>
                        <div className="col-xl-6">
                            <div className="row">
                                <div className="col-xl-6">
                                    <div className="footer-address">
                                        <h4>Our Address</h4>
                                        <p>
                                            Shanta Wester Tower, Level-10,
                                            Office Suite-1004,
                                            186 Bir Uttam Mir Shawkat Sarak
                                            (Gulshan-Tejgaon Link Road)
                                            Tejgaon, Dhaka-1208,
                                            Bangladesh
                                        </p>
                                    </div>
                                </div>
                                <div className="col-xl-6">
                                    <div className="footer-contact p-b-40">
                                        <h4>
                                            Get in Touch
                                        </h4>
                                        <a href="tel:+88 02 8878781-3" className="footer-tel">Tel : +88 02
                                            8878781-3,</a>
                                        <a href="tel:+88 02 8879248" className="footer-tel">Fax : +88 02 8879248</a>
                                    </div>
                                    <div className="footer-logos">
                                        <a href="#">
                                            <img src="/img/logo/logo-2.svg" alt="footer-logo" loading="lazy"/>
                                        </a>
                                        <a href="#">
                                            <img src="/img/logo/logo-3.svg" alt="footer-logo" loading="lazy"/>
                                        </a>
                                        <a href="#">
                                            <img src="/img/logo/logo-4.svg" alt="footer-logo" loading="lazy"/>
                                        </a>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="footer-seperator m-t-60 m-b-40"></div>
                <div className="footer-copyright text-center">
                    <p> Copyright © 2022 <a href="#">General Engineers LTD.</a> All Rights Reserved.</p>
                </div>
            </section>
        </>
    );
};

export default Footer;