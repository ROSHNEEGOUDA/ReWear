import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft,
  Heart,
  MapPin,
  Clock,
  Star,
  MessageCircle,
  ArrowUpDown,
  Share2,
  Flag
} from "lucide-react";
import jacketImg from "@/assets/jacket-1.jpg";
import dressImg from "@/assets/dress-1.jpg";
import shoesImg from "@/assets/shoes-1.jpg";
import sweaterImg from "@/assets/sweater-1.jpg";

const itemData = {
  1: {
    id: 1,
    image: jacketImg,
    title: "Vintage Denim Jacket",
    category: "Jackets",
    size: "M",
    condition: "Like New",
    location: "San Francisco, CA",
    timeAgo: "2 hours ago",
    user: {
      name: "Sarah M.",
      avatar: "",
      rating: 4.8,
      swapsCompleted: 24
    },
    description: "Beautiful vintage denim jacket in excellent condition. Barely worn, perfect for layering. Classic fit with authentic vintage wash. No stains or tears. From a smoke-free home.",
    tags: ["vintage", "denim", "casual", "layering"],
    isFavorited: false
  }
};

interface ItemDetailPageProps {
  itemId: number;
  onPageChange: (page: string, itemId?: number) => void;
}

export function ItemDetailPage({ itemId, onPageChange }: ItemDetailPageProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [swapMessage, setSwapMessage] = useState("");
  const [showSwapForm, setShowSwapForm] = useState(false);

  const item = itemData[itemId as keyof typeof itemData] || itemData[1];

  const handleSwapRequest = () => {
    // Handle swap request logic
    console.log("Swap request sent:", swapMessage);
    setShowSwapForm(false);
    setSwapMessage("");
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsFavorited(!isFavorited)}
              >
                <Heart 
                  className={`h-4 w-4 ${
                    isFavorited ? "fill-red-500 text-red-500" : ""
                  }`} 
                />
              </Button>
              <Button variant="outline" size="sm">
                <Flag className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">{item.category}</Badge>
                <Badge className="bg-green-500">{item.condition}</Badge>
              </div>
              <h1 className="text-3xl font-bold mb-4">{item.title}</h1>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Size:</span>
                  <span className="ml-2 font-medium">{item.size}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Condition:</span>
                  <span className="ml-2 font-medium">{item.condition}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-3 w-3 mr-1 text-muted-foreground" />
                  <span className="text-sm">{item.location}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-3 w-3 mr-1 text-muted-foreground" />
                  <span className="text-sm">{item.timeAgo}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* User Info */}
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={item.user.avatar} />
                <AvatarFallback>{item.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold">{item.user.name}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                    {item.user.rating}
                  </div>
                  <div>{item.user.swapsCompleted} swaps completed</div>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <MessageCircle className="h-4 w-4 mr-2" />
                Message
              </Button>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Tags */}
            <div>
              <h3 className="font-semibold mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="space-y-3">
              {!showSwapForm ? (
                <Button 
                  size="lg" 
                  className="w-full"
                  onClick={() => setShowSwapForm(true)}
                >
                  <ArrowUpDown className="h-4 w-4 mr-2" />
                  Request Swap
                </Button>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Request a Swap</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Tell Sarah why you'd like to swap and what you're offering..."
                      value={swapMessage}
                      onChange={(e) => setSwapMessage(e.target.value)}
                      rows={4}
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleSwapRequest} className="flex-1">
                        Send Request
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => setShowSwapForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              <Button variant="outline" size="lg" className="w-full">
                <MessageCircle className="h-4 w-4 mr-2" />
                Message Owner
              </Button>
            </div>
          </div>
        </div>

        {/* Similar Items */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Similar Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[dressImg, shoesImg, sweaterImg].map((img, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={img} 
                    alt={`Similar item ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">Jackets</Badge>
                    <Button variant="ghost" size="sm">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <h3 className="font-semibold mb-2">Similar Item {index + 1}</h3>
                  <div className="text-sm text-muted-foreground">
                    <div>Size: M • Like New</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}