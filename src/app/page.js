import Header from "@/components/common/Header/Header";
import HeroHome from "@/components/HeroHome/HeroHome";
import AboutProduct from "@/components/AboutProductHome/AboutProduct";
import CompanyFeatureHome from "@/components/CompanyFeatureHome/CompanyFeatureHome";
import BrandSliderHome from "@/components/BrandSliderHome/BrandSliderHome";
import AboutCompanyHome from "@/components/AboutCompanyHome/AboutCompanyHome";
import ProductPosterHome from "@/components/ProductPosterHome/ProductPosterHome";
import WhyUsHome from "@/components/WhyUsHome/WhyUsHome";
import BenifitsHome from "@/components/BenifitsHome/BenifitsHome";
import SolutionHome from "@/components/SolutionHome/SolutionHome";
import AchievementHome from "@/components/AchievementHome/AchievementHome";
import Footer from "@/components/Footer/Footer";
import CertificationHome from "@/components/CertificationHome/CertificationHome";

export default function Home() {
  return (
      <>

          <HeroHome />
          <AboutProduct />
          <CompanyFeatureHome />
          <AboutCompanyHome />
          <BrandSliderHome />
          <ProductPosterHome />
          <WhyUsHome />
          <BenifitsHome />
          <SolutionHome />
          <AchievementHome />
          <CertificationHome />
      </>
  );
}
