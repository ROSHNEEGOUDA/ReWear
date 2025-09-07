import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { 
  Search, 
  User, 
  Bell,
  Plus,
  Leaf
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Header({ currentPage, onPageChange }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onPageChange("home")}>
            <div className="bg-primary text-primary-foreground p-2 rounded-full">
              <Leaf className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold text-primary">ReWear</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Button 
              variant={currentPage === "home" ? "default" : "ghost"}
              onClick={() => onPageChange("home")}
            >
              Home
            </Button>
            <Button 
              variant={currentPage === "browse" ? "default" : "ghost"}
              onClick={() => onPageChange("browse")}
            >
              Browse
            </Button>
            <Button 
              variant={currentPage === "wishlist" ? "default" : "ghost"}
              onClick={() => onPageChange("wishlist")}
            >
              Wishlist
            </Button>
            <Button 
              variant={currentPage === "messages" ? "default" : "ghost"}
              onClick={() => onPageChange("messages")}
            >
              Messages
            </Button>
            <Button 
              variant={currentPage === "about" ? "default" : "ghost"}
              onClick={() => onPageChange("about")}
            >
              About
            </Button>
            <Button 
              variant={currentPage === "contact" ? "default" : "ghost"}
              onClick={() => onPageChange("contact")}
            >
              Contact
            </Button>
          </nav>

          {/* Search */}
          <div className="hidden lg:flex items-center space-x-2 flex-1 max-w-md mx-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search for clothing items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onPageChange("list-item")}
            >
              <Plus className="h-4 w-4 mr-2" />
              List Item
            </Button>

            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">3</Badge>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onPageChange("wishlist")}>
                  Wishlist
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onPageChange("messages")}>
                  Messages
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onPageChange("profile")}>
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onPageChange("my-items")}>
                  My Items
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onPageChange("swap-history")}>
                  Swap History
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onPageChange("settings")}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}