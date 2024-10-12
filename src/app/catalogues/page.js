"use client";

import Link from "next/link";
import Header from "@/components/common/Header/Header";
import HeroBanner from "@/components/common/HeroBanner/HeroBanner";
import {useState} from "react";
import Catalogue from "@/components/Catalogue/Catalogue";

export default function CataloguesPage(props) {
    const [bannerImage, setBannerImage] = useState('/img/thumb/thumb-28.png');

    return (
        <>
            <HeroBanner heroImageUrl={bannerImage}/>
            <Catalogue/>
        </>
    );
}
