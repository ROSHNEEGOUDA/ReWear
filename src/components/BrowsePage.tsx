import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter,
  Heart,
  MapPin,
  Clock,
  Grid3X3,
  List
} from "lucide-react";
import jacketImg from "@/assets/jacket-1.jpg";
import dressImg from "@/assets/dress-1.jpg";
import shoesImg from "@/assets/shoes-1.jpg";
import sweaterImg from "@/assets/sweater-1.jpg";

const allItems = [
  {
    id: 1,
    image: jacketImg,
    title: "Vintage Denim Jacket",
    category: "Jackets",
    size: "M",
    condition: "Like New",
    location: "San Francisco, CA",
    timeAgo: "2 hours ago",
    user: "Sarah M.",
    isFavorited: false
  },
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
    isFavorited: true
  },
  {
    id: 3,
    image: shoesImg,
    title: "White Sneakers",
    category: "Shoes",
    size: "9",
    condition: "Good",
    location: "New York, NY",
    timeAgo: "1 day ago",
    user: "Mike R.",
    isFavorited: false
  },
  {
    id: 4,
    image: sweaterImg,
    title: "Cozy Knit Sweater",
    category: "Tops",
    size: "L",
    condition: "Like New",
    location: "Portland, OR",
    timeAgo: "2 days ago",
    user: "Lisa T.",
    isFavorited: false
  },
  {
    id: 5,
    image: jacketImg,
    title: "Black Leather Jacket",
    category: "Jackets",
    size: "L",
    condition: "Excellent",
    location: "Chicago, IL",
    timeAgo: "3 days ago",
    user: "David L.",
    isFavorited: false
  },
  {
    id: 6,
    image: dressImg,
    title: "Floral Maxi Dress",
    category: "Dresses",
    size: "M",
    condition: "Good",
    location: "Miami, FL",
    timeAgo: "1 week ago",
    user: "Anna P.",
    isFavorited: false
  }
];

const categories = ["All", "Dresses", "Jeans", "Jackets", "Accessories", "Bottoms", "T-Shirts", "Shoes"];
const sizes = ["All", "XS", "S", "M", "L", "XL", "XXL"];
const conditions = ["All", "Like New", "Excellent", "Good", "Fair"];

interface BrowsePageProps {
  onPageChange: (page: string, itemId?: number) => void;
}

export function BrowsePage({ onPageChange }: BrowsePageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All");
  const [selectedCondition, setSelectedCondition] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [favorites, setFavorites] = useState<number[]>([2]);

  const toggleFavorite = (itemId: number) => {
    setFavorites(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const filteredItems = allItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSize = selectedSize === "All" || item.size === selectedSize;
    const matchesCondition = selectedCondition === "All" || item.condition === selectedCondition;
    
    return matchesSearch && matchesCategory && matchesSize && matchesCondition;
  });

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Browse Items</h1>
          <p className="text-muted-foreground">Discover amazing pre-loved clothing in your community</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedSize} onValueChange={setSelectedSize}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Size" />
              </SelectTrigger>
              <SelectContent>
                {sizes.map(size => (
                  <SelectItem key={size} value={size}>{size}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCondition} onValueChange={setSelectedCondition}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Condition" />
              </SelectTrigger>
              <SelectContent>
                {conditions.map(condition => (
                  <SelectItem key={condition} value={condition}>{condition}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-muted-foreground">
            Showing {filteredItems.length} of {allItems.length} items
          </p>
        </div>

        {/* Items Grid/List */}
        <div className={
          viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
        }>
          {filteredItems.map((item) => (
            <Card 
              key={item.id} 
              className={`overflow-hidden hover:shadow-lg transition-shadow cursor-pointer ${
                viewMode === "list" ? "flex flex-row" : ""
              }`}
              onClick={() => onPageChange("item-detail", item.id)}
            >
              <div className={
                viewMode === "grid" 
                  ? "aspect-square overflow-hidden" 
                  : "w-48 h-32 overflow-hidden flex-shrink-0"
              }>
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <CardContent className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline">{item.category}</Badge>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item.id);
                    }}
                  >
                    <Heart 
                      className={`h-4 w-4 ${
                        favorites.includes(item.id) 
                          ? "fill-red-500 text-red-500" 
                          : ""
                      }`} 
                    />
                  </Button>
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
                {viewMode === "list" && (
                  <div className="mt-4">
                    <Button size="sm" onClick={(e) => e.stopPropagation()}>
                      Request Swap
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No items found matching your criteria.</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedSize("All");
                setSelectedCondition("All");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}