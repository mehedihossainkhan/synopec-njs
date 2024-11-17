import Link from "next/link";

import React from 'react';

const OurTeam = () => {
    return (
        <>
            <section className="our-team-section">
                <div className="container">
                    <div className="row p-t-65 p-b-65">
                        <div className="col-xl-12 text-center">
                            <h2 className="common-title">
                                <span>Leaders </span>behind <span>Sinopec Bangladesh</span>
                            </h2>
                        </div>
                    </div>
                    <div className="row align-items-center p-b-65">
                        <div className="col-xl-5">
                            <div className="team-member-thumb">
                                <img src="/img/thumb/thumb-30.webp" alt="thumb" loading="lazy"/>
                            </div>
                        </div>
                        <div className="col-xl-7">
                            <h4 className="team-member-name">
                                Nafiur Rahman
                            </h4>
                            <p className="team-member-designation">
                                Managing Director
                            </p>
                            <p className="team-member-desc">
                                Nafiur Rahman graduated with an Electrical Engineering degree from the National
                                University of Singapore and brings his experience in the Oil & Gas sector to the
                                company. He contributes to the growth and diversification strategy of the company.
                            </p>
                        </div>
                    </div>
                    <div className="row align-items-center p-b-65 team-row">
                        <div className="col-xl-7">
                            <h4 className="team-member-name">
                                Chowdhury Manarat Mahfuza
                            </h4>
                            <p className="team-member-designation">
                                Chairman
                            </p>
                            <p className="team-member-desc">
                                With a doctorate in Business and Master from University College London (UCL), Ms.
                                Mahfuza brings with her years of experience and relationships in Bangladesh which adds
                                unparalleled value to the company.
                            </p>
                        </div>
                        <div className="col-xl-5">
                            <div className="team-member-thumb">
                                <img src="/img/thumb/thumb-45.webp" alt="thumb" loading="lazy"/>
                            </div>
                        </div>

                    </div>
                    <div className="row align-items-center ">
                        <div className="col-xl-5">
                            <div className="team-member-thumb">
                                <img src="/img/thumb/thumb-46.webp" alt="thumb" loading="lazy"/>
                            </div>
                        </div>
                        <div className="col-xl-7">
                            <h4 className="team-member-name">
                                Tahsin Rahman
                            </h4>
                            <p className="team-member-designation">
                                Director
                            </p>
                            <p className="team-member-desc">
                                Tahsin Rahman has been an influential leader at General Engineers Ltd. since 2018,
                                holding the position of Director. He dynamic approach and strategic vision have played a
                                pivotal role in driving the company’s lubricant sales to new heights. As the head of the
                                sales team, Tahsin has meticulously structured operations, fostering a results-driven
                                culture that emphasizes collaboration and innovation. Her leadership is marked by a
                                hands-on approach to developing and nurturing key client relationships, securing new
                                partnerships and expanding the company’s market reach.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default OurTeam;