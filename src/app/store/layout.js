import StoreHeader from "@/components/common/StoreHeader/StoreHeader";
import Footer from "@/components/common/Footer/Footer";

export default function StoreLayout ({children}) {
    return (
        <>

            <StoreHeader/>
            <div className="store-body">
                {children}
                <Footer/>
            </div>

        </>
    );
}