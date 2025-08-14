import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import FeaturedVideo from "@/components/featured-video";
import RecipeCategories from "@/components/recipe-categories";
import RecipeGrid from "@/components/recipe-grid";
import Newsletter from "@/components/newsletter";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HeroSection />
      <FeaturedVideo />
      <RecipeCategories />
      <RecipeGrid />
      <Newsletter />
      <Footer />
    </div>
  );
}
