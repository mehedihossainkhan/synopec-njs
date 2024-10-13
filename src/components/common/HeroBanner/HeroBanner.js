"use client";
import Link from "next/link";
import {useEffect, useState } from "react";

import React from 'react';

const HeroBanner = ({heroImageUrl }) => {
    return (
        <>
          <div className="hero-banner">
              <div className="container-fluid g-0 overflow-hidden">
                  <img src={heroImageUrl} alt=" Hero Banner" className="hero-banner-global"/>
              </div>
          </div>
        </>
    );
};

export default HeroBanner;