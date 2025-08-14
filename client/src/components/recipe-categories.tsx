import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import type { Category } from "@shared/schema";

export default function RecipeCategories() {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const getColorClass = (color: string) => {
    switch (color) {
      case 'primary': return 'bg-primary bg-opacity-10 text-primary';
      case 'secondary': return 'bg-secondary bg-opacity-10 text-secondary';
      case 'accent': return 'bg-accent bg-opacity-10 text-accent';
      case 'yellow': return 'bg-yellow bg-opacity-10 text-yellow';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getIconClass = (icon: string) => {
    switch (icon) {
      case 'fas fa-utensils': return 'fas fa-utensils';
      case 'fas fa-drumstick-bite': return 'fas fa-drumstick-bite';
      case 'fas fa-birthday-cake': return 'fas fa-birthday-cake';
      case 'fas fa-coffee': return 'fas fa-coffee';
      default: return 'fas fa-utensils';
    }
  };

  if (isLoading) {
    return (
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-48 mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full"></div>
                <div className="h-4 bg-gray-200 rounded w-20 mx-auto mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-16 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-heading font-bold text-3xl text-dark-gray mb-4">Browse by Category</h2>
          <p className="text-medium-gray">Find recipes for every occasion and craving</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories?.map((category) => (
            <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${getColorClass(category.color)}`}>
                  <i className={`${getIconClass(category.icon)} text-2xl`}></i>
                </div>
                <h3 className="font-heading font-semibold text-dark-gray mb-1">{category.name}</h3>
                <p className="text-sm text-medium-gray">{category.count} recipes</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
