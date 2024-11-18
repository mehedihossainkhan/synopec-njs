import Link from 'next/link';

const SolutionHome = () => {
    return (
     <>
         <div className="solution-section p-b-65">
             <div className="container">
                 <div className="row">
                     <div className="col-xl-12 p-b-65 text-center">
                         <h2 className="common-title ">
                             We&#39;ve got <span> </span>  for every <span>Industry</span>
                         </h2>
                     </div>
                     <div className="col-xl-12">
                         <div className="solution-wrapper">
                             <a href="#" className="solution-link">
                                 <img src="/img/thumb/thumb-8.webp" alt="solution" loading="lazy"/>
                                 <p>
                                     MINING & CONSTRUCTION <img src="/img/vector/vector-11.svg" alt="vector" loading="lazy"/>
                                 </p>
                             </a>
                             <a href="#" className="solution-link">
                                 <img src="/img/thumb/thumb-9.webp" alt="solution" loading="lazy"/>
                                 <p>
                                     AGRICULTURE <img src="/img/vector/vector-11.svg" alt="vector" loading="lazy"/>
                                 </p>
                             </a>
                             <a href="#" className="solution-link">
                                 <img src="/img/thumb/thumb-10.webp" alt="solution" loading="lazy"/>
                                 <p>
                                     TRUCKS AND
                                     BUSES <img src="/img/vector/vector-11.svg" alt="vector" loading="lazy"/>
                                 </p>
                             </a>
                             <a href="#" className="solution-link">
                                 <img src="/img/thumb/thumb-11.webp" alt="solution" loading="lazy"/>
                                 <p>
                                     INDUSTRIAL
                                     CONSTRUCTION <img src="/img/vector/vector-11.svg" alt="vector" loading="lazy"/>
                                 </p>
                             </a>
                             <a href="#" className="solution-link">
                                 <img src="/img/thumb/thumb-12.webp" alt="solution" loading="lazy"/>
                                 <p>
                                     CARS AND
                                     MOTORCYCLES <img src="/img/vector/vector-11.svg" alt="vector" loading="lazy"/>
                                 </p>
                             </a>

                         </div>
                     </div>
                 </div>
             </div>
         </div>
     </>
    );
};

export default SolutionHome;