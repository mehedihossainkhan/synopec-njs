import HeroBanner from "@/components/common/HeroBanner/HeroBanner";
import ShopLink from "@/components/common/ShopLink/ShopLink";
import About from "@/components/About/About";

export default function AboutPage() {

    return (
        <>
            <HeroBanner img={'/img/thumb/thumb-29.webp'}/>
            <About/>
            <ShopLink/>
        </>
    );
}
