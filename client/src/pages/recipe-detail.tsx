import { useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Clock, Users, ChefHat, Heart, Play, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { cn } from "@/lib/utils";
import { Link } from "wouter";
import type { Recipe } from "@shared/schema";

export default function RecipeDetail() {
  const [match, params] = useRoute("/recipe/:id");
  const recipeId = params?.id;

  const { data: recipe, isLoading } = useQuery<Recipe>({
    queryKey: ['/api/recipes', recipeId],
    enabled: !!recipeId,
  });

  const favoriteMutation = useMutation({
    mutationFn: async ({ isFavorite }: { isFavorite: boolean }) => {
      const response = await apiRequest('PATCH', `/api/recipes/${recipeId}/favorite`, { isFavorite });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/recipes'] });
    },
  });

  const handleFavoriteToggle = () => {
    if (!recipe) return;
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <h1 className="text-2xl font-heading font-bold text-dark-gray mb-2">Recipe Not Found</h1>
            <p className="text-medium-gray mb-4">The recipe you're looking for doesn't exist.</p>
            <Link href="/">
              <Button>Go Back Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Recipes
          </Button>
        </Link>

        {/* Recipe Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Recipe Image */}
            <div className="lg:w-1/2">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover"
                />
                {recipe.videoUrl && (
                  <div className="absolute inset-0 video-overlay flex items-center justify-center">
                    <Button
                      size="lg"
                      className="bg-white bg-opacity-90 text-primary hover:bg-white hover:bg-opacity-100 rounded-full w-20 h-20"
                    >
                      <Play className="h-8 w-8 ml-1" />
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Recipe Info */}
            <div className="lg:w-1/2 space-y-6">
              <div>
                <h1 className="font-heading font-bold text-3xl lg:text-4xl text-dark-gray mb-4">
                  {recipe.title}
                </h1>
                <p className="text-medium-gray text-lg leading-relaxed">
                  {recipe.description}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex text-lg">
                  {renderStars(recipe.rating)}
                </div>
                <span className="text-medium-gray font-medium">{recipe.rating}</span>
              </div>

              {/* Recipe Meta */}
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-medium-gray">Cook Time</p>
                    <p className="font-medium text-dark-gray">{recipe.cookTime} min</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <ChefHat className="h-5 w-5 text-secondary" />
                  <div>
                    <p className="text-sm text-medium-gray">Difficulty</p>
                    <Badge className={getDifficultyColor(recipe.difficulty)}>
                      {recipe.difficulty}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-medium-gray">Category</p>
                    <p className="font-medium text-dark-gray">{recipe.category}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  onClick={handleFavoriteToggle}
                  variant={recipe.isFavorite ? "default" : "outline"}
                  className={cn(
                    "flex-1",
                    recipe.isFavorite 
                      ? "bg-red-500 hover:bg-red-600 text-white" 
                      : "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                  )}
                  disabled={favoriteMutation.isPending}
                >
                  <Heart className={cn("h-4 w-4 mr-2", recipe.isFavorite && "fill-current")} />
                  {recipe.isFavorite ? "Favorited" : "Add to Favorites"}
                </Button>
                {recipe.videoUrl && (
                  <Button className="flex-1 bg-secondary hover:bg-secondary/90">
                    <Play className="h-4 w-4 mr-2" />
                    Watch Video
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recipe Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Ingredients */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-heading font-bold text-2xl text-dark-gray mb-4">
                Ingredients
              </h2>
              <ul className="space-y-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                    <span className="text-medium-gray">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-heading font-bold text-2xl text-dark-gray mb-4">
                Instructions
              </h2>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    <p className="text-medium-gray leading-relaxed pt-1">{instruction}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
