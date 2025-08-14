import { useState } from "react";
import { Search, Heart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-2 cursor-pointer">
              <i className="fas fa-utensils text-2xl text-primary"></i>
              <span className="font-heading font-bold text-xl text-dark-gray">CookCraft</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/">
              <a className="text-dark-gray hover:text-primary transition-colors font-medium">Recipes</a>
            </Link>
            <a href="#" className="text-dark-gray hover:text-primary transition-colors font-medium">Videos</a>
            <a href="#" className="text-dark-gray hover:text-primary transition-colors font-medium">Categories</a>
            <a href="#" className="text-dark-gray hover:text-primary transition-colors font-medium">About</a>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            </div>
            <Button className="bg-primary text-white hover:bg-primary/90">
              <Heart className="h-4 w-4 mr-2" />
              Favorites
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-2">
            <Link href="/">
              <a className="block text-dark-gray hover:text-primary transition-colors font-medium py-2">Recipes</a>
            </Link>
            <a href="#" className="block text-dark-gray hover:text-primary transition-colors font-medium py-2">Videos</a>
            <a href="#" className="block text-dark-gray hover:text-primary transition-colors font-medium py-2">Categories</a>
            <a href="#" className="block text-dark-gray hover:text-primary transition-colors font-medium py-2">About</a>
            <Button className="w-full bg-primary text-white hover:bg-primary/90 mt-4">
              <Heart className="h-4 w-4 mr-2" />
              Favorites
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
