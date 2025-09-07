import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search,
  Heart,
  MapPin,
  Clock,
  ArrowLeft,
  X
} from "lucide-react";
import jacketImg from "@/assets/jacket-1.jpg";
import dressImg from "@/assets/dress-1.jpg";
import shoesImg from "@/assets/shoes-1.jpg";
import sweaterImg from "@/assets/sweater-1.jpg";

const favoriteItems = [
  {
    id: 2,
    image: dressImg,
    title: "Summer Red Dress",
    category: "Dresses",
    size: "S",
    condition: "Excellent",
    location: "Los Angeles, CA",
    timeAgo: "4 hours ago",
    user: "Emma K.",
    status: "available"
  },
  {
    id: 7,
    image: sweaterImg,
    title: "Cozy Wool Sweater",
    category: "Tops",
    size: "M",
    condition: "Like New",
    location: "Seattle, WA",
    timeAgo: "1 day ago",
    user: "Rachel T.",
    status: "available"
  },
  {
    id: 8,
    image: shoesImg,
    title: "Brown Leather Boots",
    category: "Shoes",
    size: "8",
    condition: "Good",
    location: "Denver, CO",
    timeAgo: "3 days ago",
    user: "Alex M.",
    status: "pending"
  }
];

interface WishlistPageProps {
  onPageChange: (page: string, itemId?: number) => void;
}

export function WishlistPage({ onPageChange }: WishlistPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState(favoriteItems);

  const filteredItems = favorites.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const removeFavorite = (itemId: number) => {
    setFavorites(prev => prev.filter(item => item.id !== itemId));
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => onPageChange("browse")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Browse
        </Button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
          <p className="text-muted-foreground">Items you've saved for later</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search your wishlist..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Results */}
        {filteredItems.length > 0 ? (
          <>
            <div className="mb-4">
              <p className="text-muted-foreground">
                {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} in your wishlist
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <Card 
                  key={item.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                  onClick={() => onPageChange("item-detail", item.id)}
                >
                  <div className="aspect-square overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFavorite(item.id);
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                    {item.status === "pending" && (
                      <Badge className="absolute top-2 left-2 bg-yellow-500">
                        Swap Pending
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{item.category}</Badge>
                      <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div>Size: {item.size} • {item.condition}</div>
                      <div>By {item.user}</div>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {item.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {item.timeAgo}
                      </div>
                    </div>
                    <div className="mt-4">
                      <Button 
                        size="sm" 
                        className="w-full"
                        disabled={item.status === "pending"}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {item.status === "pending" ? "Swap Pending" : "Request Swap"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Your wishlist is empty</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery ? "No items match your search." : "Start browsing to add items to your wishlist!"}
            </p>
            {searchQuery ? (
              <Button 
                variant="outline"
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </Button>
            ) : (
              <Button onClick={() => onPageChange("browse")}>
                Browse Items
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}