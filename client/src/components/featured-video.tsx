import { useQuery } from "@tanstack/react-query";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Video } from "@shared/schema";

export default function FeaturedVideo() {
  const { data: video, isLoading } = useQuery<Video>({
    queryKey: ['/api/videos/featured'],
  });

  if (isLoading) {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mx-auto animate-pulse"></div>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="aspect-video bg-gray-200 rounded-xl animate-pulse"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!video) return null;

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-heading font-bold text-3xl text-dark-gray mb-4">Featured Cooking Video</h2>
          <p className="text-medium-gray max-w-2xl mx-auto">Learn from professional chefs with our step-by-step video tutorials</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden">
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="w-full h-full object-cover"
            />
            <div className="video-overlay absolute inset-0 flex items-center justify-center">
              <Button
                size="lg"
                className="bg-white bg-opacity-90 rounded-full w-20 h-20 hover:scale-110 transition-transform text-primary hover:bg-white hover:bg-opacity-100"
              >
                <Play className="h-8 w-8 ml-1" />
              </Button>
            </div>
          </div>
          <div className="mt-4 text-center">
            <h3 className="font-heading font-semibold text-xl text-dark-gray mb-2">
              {video.title}
            </h3>
            <p className="text-medium-gray">
              {video.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
