"use client";

import Link from "next/link";
import Header from "@/components/common/Header/Header";
import {useState} from "react";
import HeroBanner from "@/components/common/HeroBanner/HeroBanner";
import ShopLink from "@/components/common/ShopLink/ShopLink";
import About from "@/components/About/About";

export default function AboutPage(props) {
    const [bannerImage, setBannerImage] = useState('/img/thumb/thumb-27.png');

    return (
        <>
            <HeroBanner heroImageUrl={bannerImage}
            />
            <About/>
           <ShopLink/>
        </>
    );
}
