import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  TrendingUp, 
  Users, 
  Recycle, 
  Heart,
  MapPin,
  Clock
} from "lucide-react";
import jacketImg from "@/assets/jacket-1.jpg";
import dressImg from "@/assets/dress-1.jpg";
import shoesImg from "@/assets/shoes-1.jpg";
import sweaterImg from "@/assets/sweater-1.jpg";

const featuredItems = [
  {
    id: 1,
    image: jacketImg,
    title: "Vintage Denim Jacket",
    category: "Jackets",
    size: "M",
    condition: "Like New",
    location: "San Francisco, CA",
    timeAgo: "2 hours ago"
  },
  {
    id: 2,
    image: dressImg,
    title: "Summer Red Dress",
    category: "Dresses",
    size: "S",
    condition: "Excellent",
    location: "Los Angeles, CA",
    timeAgo: "4 hours ago"
  },
  {
    id: 3,
    image: shoesImg,
    title: "White Sneakers",
    category: "Shoes",
    size: "9",
    condition: "Good",
    location: "New York, NY",
    timeAgo: "1 day ago"
  },
  {
    id: 4,
    image: sweaterImg,
    title: "Cozy Knit Sweater",
    category: "Tops",
    size: "L",
    condition: "Like New",
    location: "Portland, OR",
    timeAgo: "2 days ago"
  }
];

const categories = [
  "Dresses", "Jeans", "Jackets", "Accessories", "Bottoms", "T-Shirts", "Shoes"
];

const stats = [
  { label: "Active Users", value: "12,543", icon: Users },
  { label: "Clothes Swapped", value: "8,925", icon: TrendingUp },
  { label: "Waste Paused (tons)", value: "42.3", icon: Recycle }
];

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl font-bold mb-6 text-foreground">
            Join ReWear and help reduce textile waste
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Swap, share, and discover pre-loved clothing in your community. 
            Together, we're pausing fast fashion one item at a time.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => onPageChange("browse")}>
              Start Browsing
            </Button>
            <Button variant="outline" size="lg" onClick={() => onPageChange("list-item")}>
              List Your Items
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <stat.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Badge 
                key={category} 
                variant="secondary" 
                className="text-lg py-2 px-6 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{item.category}</Badge>
                    <Button variant="ghost" size="sm">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>Size: {item.size} • {item.condition}</div>
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {item.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {item.timeAgo}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How ReWear Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">List Your Items</h3>
              <p className="text-muted-foreground">
                Upload photos and descriptions of clothes you no longer wear. 
                Simple, sustainable, and community-driven.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">Browse & Request</h3>
              <p className="text-muted-foreground">
                Discover amazing pre-loved items in your area. 
                Request swaps with other community members.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Exchange & Enjoy</h3>
              <p className="text-muted-foreground">
                Meet up safely, exchange items, and enjoy your new-to-you clothes. 
                Reduce waste while refreshing your wardrobe!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}