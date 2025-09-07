import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Search,
  ArrowLeft,
  Send,
  MoreVertical,
  ArrowUpDown
} from "lucide-react";
import jacketImg from "@/assets/jacket-1.jpg";
import dressImg from "@/assets/dress-1.jpg";

const conversations = [
  {
    id: 1,
    user: {
      name: "Sarah M.",
      avatar: "",
      lastSeen: "2 min ago"
    },
    lastMessage: "Sounds great! When would be a good time to meet?",
    timestamp: "2:30 PM",
    unread: 2,
    swapItem: {
      myItem: "Black Leather Boots",
      theirItem: "Vintage Denim Jacket", 
      image: jacketImg
    }
  },
  {
    id: 2,
    user: {
      name: "Emma K.",
      avatar: "",
      lastSeen: "1 hour ago"
    },
    lastMessage: "Hi! I'm interested in your summer dress.",
    timestamp: "1:15 PM",
    unread: 0,
    swapItem: {
      myItem: "Summer Red Dress",
      theirItem: "White Sneakers",
      image: dressImg
    }
  },
  {
    id: 3,
    user: {
      name: "Mike R.",
      avatar: "",
      lastSeen: "3 hours ago"
    },
    lastMessage: "Thanks for the quick response!",
    timestamp: "11:45 AM",
    unread: 0,
    swapItem: null
  }
];

const messages = [
  {
    id: 1,
    sender: "them",
    message: "Hi! I'm really interested in your vintage denim jacket. Would you be open to swapping it for my leather boots?",
    timestamp: "2:25 PM"
  },
  {
    id: 2,
    sender: "me",
    message: "Hi Sarah! Yes, I'd definitely consider that. Could you send me some photos of the boots?",
    timestamp: "2:27 PM"
  },
  {
    id: 3,
    sender: "them",
    message: "Of course! Here are some photos. They're size 8, barely worn.",
    timestamp: "2:28 PM"
  },
  {
    id: 4,
    sender: "me",
    message: "They look great! What's the condition like?",
    timestamp: "2:29 PM"
  },
  {
    id: 5,
    sender: "them",
    message: "Sounds great! When would be a good time to meet?",
    timestamp: "2:30 PM"
  }
];

interface MessagesPageProps {
  onPageChange: (page: string) => void;
}

export function MessagesPage({ onPageChange }: MessagesPageProps) {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentConversation = conversations.find(c => c.id === selectedConversation);

  const sendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        {/* Conversations Sidebar */}
        <div className="w-80 border-r border-border flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <Button 
              variant="ghost" 
              className="mb-4"
              onClick={() => onPageChange("profile")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Profile
            </Button>
            <h1 className="text-xl font-bold mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-4 cursor-pointer hover:bg-muted/50 border-b border-border ${
                  selectedConversation === conversation.id ? 'bg-muted' : ''
                }`}
                onClick={() => setSelectedConversation(conversation.id)}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={conversation.user.avatar} />
                    <AvatarFallback>
                      {conversation.user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-sm truncate">
                        {conversation.user.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {conversation.timestamp}
                        </span>
                        {conversation.unread > 0 && (
                          <Badge className="bg-primary text-primary-foreground text-xs px-2 py-0">
                            {conversation.unread}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-2">
                      {conversation.lastMessage}
                    </p>
                    {conversation.swapItem && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ArrowUpDown className="h-3 w-3" />
                        <span className="truncate">
                          {conversation.swapItem.myItem} ↔ {conversation.swapItem.theirItem}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConversation && currentConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={currentConversation.user.avatar} />
                      <AvatarFallback>
                        {currentConversation.user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h2 className="font-semibold">{currentConversation.user.name}</h2>
                      <p className="text-sm text-muted-foreground">
                        Last seen {currentConversation.user.lastSeen}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>

                {/* Swap Context */}
                {currentConversation.swapItem && (
                  <Card className="mt-4">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <img 
                          src={currentConversation.swapItem.image} 
                          alt="Swap item"
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-sm">
                            <ArrowUpDown className="h-3 w-3" />
                            <span>Swapping</span>
                          </div>
                          <p className="text-sm font-medium">
                            {currentConversation.swapItem.myItem} ↔ {currentConversation.swapItem.theirItem}
                          </p>
                        </div>
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === 'me'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="text-sm">{message.message}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'me' 
                          ? 'text-primary-foreground/70' 
                          : 'text-muted-foreground'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
                <p className="text-muted-foreground">
                  Choose a conversation from the sidebar to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}