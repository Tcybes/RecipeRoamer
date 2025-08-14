import { type Recipe, type InsertRecipe, type Category, type InsertCategory, type Video, type InsertVideo } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Recipe methods
  getRecipes(): Promise<Recipe[]>;
  getRecipe(id: string): Promise<Recipe | undefined>;
  getRecipesByCategory(category: string): Promise<Recipe[]>;
  searchRecipes(query: string): Promise<Recipe[]>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  updateRecipeFavorite(id: string, isFavorite: boolean): Promise<Recipe | undefined>;

  // Category methods
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Video methods
  getVideos(): Promise<Video[]>;
  getFeaturedVideo(): Promise<Video | undefined>;
  createVideo(video: InsertVideo): Promise<Video>;
}

export class MemStorage implements IStorage {
  private recipes: Map<string, Recipe>;
  private categories: Map<string, Category>;
  private videos: Map<string, Video>;

  constructor() {
    this.recipes = new Map();
    this.categories = new Map();
    this.videos = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize categories
    const categoriesData: InsertCategory[] = [
      {
        name: "Appetizers",
        icon: "fas fa-utensils",
        count: 24,
        color: "primary",
      },
      {
        name: "Main Courses",
        icon: "fas fa-drumstick-bite",
        count: 48,
        color: "secondary",
      },
      {
        name: "Desserts",
        icon: "fas fa-birthday-cake",
        count: 32,
        color: "accent",
      },
      {
        name: "Beverages",
        icon: "fas fa-coffee",
        count: 16,
        color: "yellow",
      },
    ];

    categoriesData.forEach(categoryData => {
      const id = randomUUID();
      const category: Category = { ...categoryData, id };
      this.categories.set(id, category);
    });

    // Initialize featured video
    const featuredVideoData: InsertVideo = {
      title: "Perfect Pasta Carbonara - Traditional Italian Recipe",
      description: "Learn how to make authentic Italian carbonara with Chef Marco's traditional family recipe",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      thumbnailUrl: "https://pixabay.com/get/gae082e619311d9d7e6905a1015c9c10fb63cf4b2a69e0f674fb3729c89624f1d23e4b74af20057536e4a3429c6375cc2ea8dd32a2a3ede37fc53ccd5c808f9aa_1280.jpg",
      duration: 900,
      isFeatured: 1,
    };

    const videoId = randomUUID();
    const video: Video = { ...featuredVideoData, id: videoId };
    this.videos.set(videoId, video);

    // Initialize recipes
    const recipesData: InsertRecipe[] = [
      {
        title: "Creamy Mushroom Risotto",
        description: "Rich and creamy Italian risotto with mixed wild mushrooms and fresh herbs",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 30,
        difficulty: "Medium",
        rating: 4.8,
        category: "Main Courses",
        ingredients: ["Arborio rice", "Mixed mushrooms", "Vegetable stock", "White wine", "Parmesan cheese", "Butter", "Onion", "Garlic"],
        instructions: ["Heat stock in a saucepan", "Sauté mushrooms until golden", "Cook onion and garlic until soft", "Add rice and stir for 2 minutes", "Add wine and stir until absorbed", "Add stock gradually while stirring", "Stir in mushrooms and cheese", "Season and serve immediately"],
        videoUrl: "https://www.youtube.com/watch?v=example1",
        isFavorite: 0,
      },
      {
        title: "Mediterranean Garden Salad",
        description: "Fresh and vibrant salad with tomatoes, olives, feta cheese and homemade dressing",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 15,
        difficulty: "Easy",
        rating: 4.6,
        category: "Appetizers",
        ingredients: ["Mixed greens", "Cherry tomatoes", "Cucumber", "Red onion", "Kalamata olives", "Feta cheese", "Olive oil", "Lemon juice"],
        instructions: ["Wash and dry the greens", "Chop vegetables into bite-sized pieces", "Combine all vegetables in a large bowl", "Whisk together olive oil and lemon juice", "Add dressing and toss gently", "Top with feta cheese and olives", "Serve immediately"],
        videoUrl: null,
        isFavorite: 1,
      },
      {
        title: "Grilled Salmon with Vegetables",
        description: "Perfectly seasoned salmon with colorful roasted vegetables and lemon herb butter",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 25,
        difficulty: "Medium",
        rating: 4.9,
        category: "Main Courses",
        ingredients: ["Salmon fillets", "Zucchini", "Bell peppers", "Cherry tomatoes", "Lemon", "Butter", "Fresh herbs", "Olive oil"],
        instructions: ["Preheat grill to medium-high heat", "Season salmon with salt and pepper", "Cut vegetables into uniform pieces", "Toss vegetables with olive oil", "Grill salmon for 4-5 minutes per side", "Grill vegetables until tender", "Make herb butter with lemon", "Serve salmon topped with herb butter"],
        videoUrl: "https://www.youtube.com/watch?v=example3",
        isFavorite: 0,
      },
      {
        title: "Chocolate Lava Cake",
        description: "Decadent chocolate dessert with a warm molten center, served with fresh berries",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 35,
        difficulty: "Hard",
        rating: 4.7,
        category: "Desserts",
        ingredients: ["Dark chocolate", "Butter", "Eggs", "Sugar", "Flour", "Vanilla extract", "Fresh berries", "Powdered sugar"],
        instructions: ["Preheat oven to 425°F", "Melt chocolate and butter", "Whisk eggs and sugar until thick", "Fold in melted chocolate", "Add flour and vanilla", "Pour into greased ramekins", "Bake for 12-14 minutes", "Serve immediately with berries"],
        videoUrl: null,
        isFavorite: 0,
      },
      {
        title: "Classic Chicken Noodle Soup",
        description: "Hearty and comforting soup with tender chicken, vegetables, and homemade noodles",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 45,
        difficulty: "Easy",
        rating: 4.8,
        category: "Main Courses",
        ingredients: ["Chicken breast", "Egg noodles", "Carrots", "Celery", "Onion", "Chicken broth", "Bay leaves", "Fresh parsley"],
        instructions: ["Sauté onion, carrots, and celery", "Add chicken and broth", "Simmer until chicken is tender", "Remove chicken and shred", "Cook noodles separately", "Return chicken to pot", "Add cooked noodles", "Season and garnish with parsley"],
        videoUrl: "https://www.youtube.com/watch?v=example5",
        isFavorite: 1,
      },
      {
        title: "Avocado Toast Deluxe",
        description: "Creamy avocado on sourdough toast topped with poached egg and fresh microgreens",
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 10,
        difficulty: "Easy",
        rating: 4.5,
        category: "Appetizers",
        ingredients: ["Sourdough bread", "Ripe avocado", "Eggs", "Microgreens", "Lemon juice", "Salt", "Black pepper", "Red pepper flakes"],
        instructions: ["Toast bread until golden", "Mash avocado with lemon juice", "Season avocado with salt and pepper", "Poach eggs in simmering water", "Spread avocado on toast", "Top with poached egg", "Garnish with microgreens", "Sprinkle with red pepper flakes"],
        videoUrl: null,
        isFavorite: 0,
      },
      {
        title: "Hearty Beef Stew",
        description: "Slow-cooked beef stew with tender vegetables in a rich, savory broth",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 135,
        difficulty: "Medium",
        rating: 4.9,
        category: "Main Courses",
        ingredients: ["Beef chuck", "Potatoes", "Carrots", "Onion", "Beef broth", "Tomato paste", "Red wine", "Fresh thyme"],
        instructions: ["Brown beef in batches", "Sauté onions until soft", "Add tomato paste and cook 1 minute", "Deglaze with red wine", "Add broth and return beef", "Simmer for 1.5 hours", "Add vegetables", "Cook until tender"],
        videoUrl: "https://www.youtube.com/watch?v=example7",
        isFavorite: 1,
      },
      {
        title: "Tropical Smoothie Bowl",
        description: "Refreshing acai smoothie bowl with tropical fruits, granola, and coconut flakes",
        image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        cookTime: 5,
        difficulty: "Easy",
        rating: 4.6,
        category: "Beverages",
        ingredients: ["Frozen acai", "Banana", "Mango", "Pineapple", "Coconut milk", "Granola", "Coconut flakes", "Chia seeds"],
        instructions: ["Blend frozen acai with coconut milk", "Add banana for creaminess", "Pour into bowl", "Arrange fresh fruit on top", "Sprinkle with granola", "Add coconut flakes", "Top with chia seeds", "Serve immediately"],
        videoUrl: null,
        isFavorite: 0,
      },
    ];

    recipesData.forEach(recipeData => {
      const id = randomUUID();
      const recipe: Recipe = { ...recipeData, id };
      this.recipes.set(id, recipe);
    });
  }

  async getRecipes(): Promise<Recipe[]> {
    return Array.from(this.recipes.values());
  }

  async getRecipe(id: string): Promise<Recipe | undefined> {
    return this.recipes.get(id);
  }

  async getRecipesByCategory(category: string): Promise<Recipe[]> {
    return Array.from(this.recipes.values()).filter(recipe => recipe.category === category);
  }

  async searchRecipes(query: string): Promise<Recipe[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.recipes.values()).filter(recipe =>
      recipe.title.toLowerCase().includes(lowercaseQuery) ||
      recipe.description.toLowerCase().includes(lowercaseQuery) ||
      recipe.category.toLowerCase().includes(lowercaseQuery) ||
      recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(lowercaseQuery))
    );
  }

  async createRecipe(insertRecipe: InsertRecipe): Promise<Recipe> {
    const id = randomUUID();
    const recipe: Recipe = { ...insertRecipe, id };
    this.recipes.set(id, recipe);
    return recipe;
  }

  async updateRecipeFavorite(id: string, isFavorite: boolean): Promise<Recipe | undefined> {
    const recipe = this.recipes.get(id);
    if (recipe) {
      recipe.isFavorite = isFavorite ? 1 : 0;
      this.recipes.set(id, recipe);
    }
    return recipe;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async getVideos(): Promise<Video[]> {
    return Array.from(this.videos.values());
  }

  async getFeaturedVideo(): Promise<Video | undefined> {
    return Array.from(this.videos.values()).find(video => video.isFeatured === 1);
  }

  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const id = randomUUID();
    const video: Video = { ...insertVideo, id };
    this.videos.set(id, video);
    return video;
  }
}

export const storage = new MemStorage();
