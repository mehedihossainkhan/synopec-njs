"use client";

import Link from "next/link";
import Header from "@/components/common/Header/Header";
import {useState} from "react";
import HeroBanner from "@/components/common/HeroBanner/HeroBanner";
import OurTeam from "@/components/OurteamTeam/OurTeam";
import ShopLink from "@/components/common/ShopLink/ShopLink";

export default function TeamPage(props) {
    const [bannerImage, setBannerImage] = useState('/img/thumb/thumb-27.png');

    return (
        <>
            <HeroBanner img={'/img/thumb/thumb-27.webp'}/>
            <OurTeam />
            <ShopLink/>
        </>
    );
}
