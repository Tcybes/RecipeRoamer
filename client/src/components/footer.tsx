export default function Footer() {
  return (
    <footer className="bg-dark-gray text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <i className="fas fa-utensils text-2xl text-primary"></i>
              <span className="font-heading font-bold text-xl">CookCraft</span>
            </div>
            <p className="text-gray-300">
              Your ultimate destination for delicious recipes, cooking videos, and culinary inspiration.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <i className="fab fa-youtube text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <i className="fab fa-pinterest text-xl"></i>
              </a>
            </div>
          </div>

          {/* Recipes */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Recipes</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Appetizers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Main Courses</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Desserts</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Beverages</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Quick & Easy</a></li>
            </ul>
          </div>

          {/* Learning */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Learning</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Cooking Videos</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Cooking Tips</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Kitchen Basics</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Meal Planning</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Nutrition Guide</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300">
            © 2024 CookCraft. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
