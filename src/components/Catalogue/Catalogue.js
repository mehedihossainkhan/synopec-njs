import Link from 'next/link';
import React from 'react';

const Catalogue = () => {
    const catalogues = [
        { id: 1, name: "Gasoline Engine", file: "PDF01", downloadFile: "test.txt" },
        { id: 2, name: "Diesel Engine", file: "PDF01", downloadFile: "test.txt" },
        { id: 3, name: "Industrial Oil", file: "PDF01", downloadFile: "test.txt" },
    ];

    return (
        <>
            <section className="catalogue-section p-t-65 p-b-65">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 text-center">
                            <h2 className="common-title">
                                Find your <span>Product Catalogue</span>
                            </h2>
                        </div>
                    </div>
                    <div className="row">
                        <div className="catalogue-wrapper">
                            <div className="row">
                                {catalogues.map((catalogue) => (
                                    <div key={catalogue.id} className="col-xl-4">
                                        <div className="file-thumb m-b-30">
                                            <span>{catalogue.file}</span> {/* Display the file name */}
                                        </div>
                                        <div className="catalogue-name m-b-30">
                                            <p>{catalogue.name}</p> {/* Display the catalogue name */}
                                        </div>
                                        <div className="catalogue-btn-wrapper">
                                            {/* Download button */}
                                            <Link
                                                href={`/upload/${catalogue.downloadFile}`}
                                                className="catalogue-btn-1"
                                                download={catalogue.downloadFile} // This will trigger the file download
                                            >
                                                <img src="/img/vector/vector-15.svg" alt="Download" />
                                            </Link>
                                            {/* Contact Us button */}
                                            <Link href="/contact" className="catalogue-btn-2">
                                                <img src="/img/vector/vector-14.svg" alt="Contact Us" /> Contact Us
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Catalogue;
