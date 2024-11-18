
import HeroBanner from "@/components/common/HeroBanner/HeroBanner";
import OurTeam from "@/components/OurteamTeam/OurTeam";
import ShopLink from "@/components/common/ShopLink/ShopLink";

export default function TeamPage() {
    

    return (
        <>
            <HeroBanner img={'/img/thumb/thumb-27.webp'}/>
            <OurTeam />
            <ShopLink/>
            
        </>
    );
}
