import { Clock, Heart } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { cn } from "@/lib/utils";
import { Link } from "wouter";
import type { Recipe } from "@shared/schema";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const favoriteMutation = useMutation({
    mutationFn: async ({ isFavorite }: { isFavorite: boolean }) => {
      const response = await apiRequest('PATCH', `/api/recipes/${recipe.id}/favorite`, { isFavorite });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/recipes'] });
    },
  });

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    favoriteMutation.mutate({ isFavorite: !recipe.isFavorite });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-600';
      case 'medium': return 'bg-yellow-100 text-yellow-600';
      case 'hard': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="text-yellow-400">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">☆</span>);
    }

    return stars;
  };

  return (
    <Link href={`/recipe/${recipe.id}`}>
      <Card className="recipe-card bg-white shadow-md overflow-hidden cursor-pointer">
        <div className="relative">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-2 right-2 bg-white bg-opacity-90 rounded-full p-2">
            <button
              onClick={handleFavoriteClick}
              disabled={favoriteMutation.isPending}
              className="transition-colors"
            >
              <Heart 
                className={cn(
                  "h-4 w-4 transition-colors",
                  recipe.isFavorite 
                    ? "text-red-500 fill-current" 
                    : "text-gray-400 hover:text-red-500"
                )}
              />
            </button>
          </div>
          <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            <span>{recipe.cookTime} min</span>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-heading font-semibold text-lg text-dark-gray mb-2 line-clamp-1">
            {recipe.title}
          </h3>
          <p className="text-medium-gray text-sm mb-3 line-clamp-2">
            {recipe.description}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <div className="flex text-sm">
                {renderStars(recipe.rating)}
              </div>
              <span className="text-sm text-medium-gray ml-1">{recipe.rating}</span>
            </div>
            <Badge className={`text-xs ${getDifficultyColor(recipe.difficulty)}`}>
              {recipe.difficulty}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
