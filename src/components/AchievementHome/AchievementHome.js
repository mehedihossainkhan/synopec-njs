import Link from 'next/link';


const AchievementHome = () => {
    return (
        <>
            <section className="achievement-section p-b-65">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 p-b-20">
                            <div className="achievement-card">
                                <div className="row align-items-center">
                                    <div className="col-xl-5">
                                        <img src="/img/thumb/thumb-13.png" alt="thumb" loading="lazy"
                                             className="achievement-card-img"/>
                                    </div>
                                    <div className="col-xl-7">
                                        <div className="achievement-card-body">
                                            <p className="achievement-body-title p-b-40">Powering Tomorrow&#39;s
                                                Innovations</p>
                                            <p className="achievement-body-desc p-b-40">
                                                ILD is investing in turn key lubricant supply programs for its
                                                customers.
                                                From supply logistics, site management, technical programs, oil
                                                cleanliness and storage solutions, ILD has delivered comprehensive
                                                lubricant programs to its customers across Australia.
                                                <br/>
                                                <br/>
                                                ILDs customers are experiencing a new and......
                                            </p>
                                            <a href="#" className="hero-btn">
                                                Read More <img src="/img/vector/vector-13.svg" alt="vector" loading="lazy"/>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-12">
                            <div className="achievement-card">
                                <div className="row align-items-center">
                                    <div className="col-xl-5">
                                        <img src="/img/thumb/thumb-14.png" alt="thumb" loading="lazy"
                                             className="achievement-card-img"/>
                                    </div>
                                    <div className="col-xl-7">
                                        <div className="achievement-card-body">
                                            <p className="achievement-body-title p-b-40">Largest oil refiner in the
                                                world</p>
                                            <p className="achievement-body-desc p-b-40">
                                                Sinopec is the second largest oil refiner in the world and one of the
                                                largest lubricant manufacturers.
                                                <br/>
                                                <br/>

                                                Its products for Australia are blended at their new state-of-the-art
                                                plant in Singapore and designed to perform......
                                            </p>
                                            <a href="#" className="hero-btn">
                                                Read More <img src="/img/vector/vector-13.svg" alt="vector" loading="lazy"/>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AchievementHome;