import Link from 'next/link';

const Catalogue = () => {
    const catalogues = [
        { id: 1, name: "JUSTAR PCMO", file: "PDF01", downloadFile: "JUSTAR PCMO.pdf", img:"JUSTAR PCMO.png"  },
        { id: 2, name: "MCO", file: "PDF01", downloadFile: "MCO.pdf", img:"MCO.png" },
        { id: 3, name: "TULUX DEO", file: "PDF01", downloadFile: "TULUX DEO.pdf", img:"TULUX DEO.png" },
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
                                            <img src={`/uploads/${catalogue.img}`} alt={catalogue.name} loading="lazy"/> {/* Display the catalogue image */}
                                        </div>
                                        <div className="catalogue-name m-b-30">
                                            <p>{catalogue.name}</p> {/* Display the catalogue name */}
                                        </div>
                                        <div className="catalogue-btn-wrapper">
                                            {/* Download button */}
                                            <a
                                                href={`/uploads/${catalogue.downloadFile}`}
                                                className="catalogue-btn-1"
                                                download={catalogue.downloadFile} // This will trigger the file download
                                            >
                                                <img src="/img/vector/vector-15.svg" alt="Download" loading="lazy"/>
                                            </a>
                                            {/* Contact Us button */}
                                            <Link href={`/uploads/${catalogue.downloadFile}`} className="catalogue-btn-2">
                                                <img src="/img/vector/vector-14.svg" alt="Contact Us" loading="lazy" /> Download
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
