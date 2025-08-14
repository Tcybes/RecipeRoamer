import { Button } from "@/components/ui/button";
import { Play, BookOpen } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="hero-gradient py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="font-heading font-bold text-4xl lg:text-5xl text-dark-gray leading-tight">
              Discover Amazing{" "}
              <span className="text-primary">Recipes</span> &{" "}
              <span className="text-secondary">Cooking Videos</span>
            </h1>
            <p className="text-lg text-medium-gray max-w-lg">
              From quick weeknight dinners to gourmet weekend projects, find your next favorite dish with step-by-step instructions and video tutorials.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-primary text-white hover:bg-primary/90 px-6 py-3 font-medium">
                <Play className="h-4 w-4 mr-2" />
                Watch Cooking Videos
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 font-medium"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Browse Recipes
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Chef preparing a colorful dish"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
