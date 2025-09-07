import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Plus, 
  Settings, 
  Camera,
  MapPin,
  Calendar,
  Star,
  ArrowUpDown
} from "lucide-react";
import jacketImg from "@/assets/jacket-1.jpg";
import dressImg from "@/assets/dress-1.jpg";
import shoesImg from "@/assets/shoes-1.jpg";
import sweaterImg from "@/assets/sweater-1.jpg";

const myItems = [
  {
    id: 1,
    image: jacketImg,
    title: "Vintage Denim Jacket",
    category: "Jackets",
    size: "M",
    condition: "Like New",
    status: "active",
    views: 45,
    likes: 12
  },
  {
    id: 2,
    image: dressImg,
    title: "Summer Red Dress",
    category: "Dresses", 
    size: "S",
    condition: "Excellent",
    status: "pending",
    views: 23,
    likes: 8
  }
];

const swapHistory = [
  {
    id: 1,
    myItem: "Blue T-Shirt",
    theirItem: "White Sneakers",
    partner: "Sarah M.",
    date: "2024-08-15",
    status: "completed"
  },
  {
    id: 2,
    myItem: "Black Jeans",
    theirItem: "Green Sweater",
    partner: "Mike K.",
    date: "2024-08-10",
    status: "completed"
  }
];

const ongoingSwaps = [
  {
    id: 1,
    myItem: "Vintage Denim Jacket",
    theirItem: "Leather Boots",
    partner: "Emma R.",
    status: "requested",
    date: "2024-08-20"
  }
];

interface ProfilePageProps {
  onPageChange: (page: string) => void;
}

export function ProfilePage({ onPageChange }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState("items");

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative">
                <Avatar className="w-32 h-32">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback className="text-2xl">JD</AvatarFallback>
                </Avatar>
                <Button 
                  size="sm" 
                  className="absolute bottom-0 right-0 rounded-full p-2"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">Jane Doe</h1>
                <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-6 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">24</div>
                    <div className="text-sm text-muted-foreground">Items Listed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">18</div>
                    <div className="text-sm text-muted-foreground">Swaps Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-2xl font-bold text-foreground">4.8</span>
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    </div>
                    <div className="text-sm text-muted-foreground">Rating</div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Passionate about sustainable fashion and reducing textile waste. 
                  Love finding new homes for clothes I no longer wear!
                </p>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={() => onPageChange("settings")}>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button onClick={() => onPageChange("list-item")}>
                  <Plus className="h-4 w-4 mr-2" />
                  List Item
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="items">My Items</TabsTrigger>
            <TabsTrigger value="ongoing">Ongoing Swaps</TabsTrigger>
            <TabsTrigger value="history">Swap History</TabsTrigger>
          </TabsList>

          {/* My Items Tab */}
          <TabsContent value="items" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <div className="aspect-square overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge 
                      className={`absolute top-2 right-2 ${
                        item.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{item.category}</Badge>
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div>Size: {item.size} • {item.condition}</div>
                      <div>{item.views} views • {item.likes} likes</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Ongoing Swaps Tab */}
          <TabsContent value="ongoing" className="mt-6">
            <div className="space-y-4">
              {ongoingSwaps.map((swap) => (
                <Card key={swap.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <ArrowUpDown className="h-8 w-8 text-primary" />
                        <div>
                          <div className="font-semibold">
                            {swap.myItem} ↔ {swap.theirItem}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            With {swap.partner} • {swap.date}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={swap.status === 'requested' ? 'secondary' : 'default'}>
                          {swap.status}
                        </Badge>
                        <Button size="sm">View Details</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Swap History Tab */}
          <TabsContent value="history" className="mt-6">
            <div className="space-y-4">
              {swapHistory.map((swap) => (
                <Card key={swap.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <ArrowUpDown className="h-8 w-8 text-green-500" />
                        <div>
                          <div className="font-semibold">
                            {swap.myItem} ↔ {swap.theirItem}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            With {swap.partner} • {swap.date}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-500">
                          {swap.status}
                        </Badge>
                        <Button variant="outline" size="sm">Rate Experience</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}