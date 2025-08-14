import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter.",
      });
      setEmail("");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <section className="py-12 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading font-bold text-3xl text-white mb-4">
          Never Miss a Recipe
        </h2>
        <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter and get the latest recipes, cooking tips, and video tutorials delivered to your inbox weekly.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-white border-0 outline-none focus:ring-2 focus:ring-white"
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-white text-primary hover:bg-gray-100 font-medium"
          >
            {isLoading ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>

        <p className="text-orange-100 text-sm mt-4">
          Join 50,000+ home cooks who love our recipes!
        </p>
      </div>
    </section>
  );
}
