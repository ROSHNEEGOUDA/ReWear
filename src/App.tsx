import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/theme-provider";

import { Header } from "@/components/Header";
import { HomePage } from "@/components/HomePage";
import { AboutPage } from "@/components/AboutPage";
import { ContactPage } from "@/components/ContactPage";
import { ProfilePage } from "@/components/ProfilePage";
import { BrowsePage } from "@/components/BrowsePage";
import { ItemDetailPage } from "@/components/ItemDetailPage";
import { ListItemPage } from "@/components/ListItemPage";
import { WishlistPage } from "@/components/WishlistPage";
import { MessagesPage } from "@/components/MessagesPage";
import { Footer } from "@/components/Footer";

import SignupPage from "@/pages/signup";
import LoginPage from "@/pages/login";   // ✅ new login import
import { AuthProvider } from "@/contexts/auth-context";

const queryClient = new QueryClient();

const App = () => {
  const [currentPage, setCurrentPage] = useState("signup");
  // const { user } = useAuth();
  //const [currentPage, setCurrentPage] = useState("home");
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);

  const handlePageChange = (page: string, itemId?: number) => {
    setCurrentPage(page);
    if (itemId) setSelectedItemId(itemId);
  };


  const renderPage = () => {

  //   if (!user) {
  //   return <LoginPage onPageChange={handlePageChange} />
  // }

    switch (currentPage) {
      case "home":
        return <HomePage onPageChange={handlePageChange} />;
      case "browse":
        return <BrowsePage onPageChange={handlePageChange} />;
      case "item-detail":
        return (
          <ItemDetailPage
            itemId={selectedItemId || 1}
            onPageChange={handlePageChange}
          />
        );
      case "list-item":
        return <ListItemPage onPageChange={handlePageChange} />;
      case "wishlist":
        return <WishlistPage onPageChange={handlePageChange} />;
      case "messages":
        return <MessagesPage onPageChange={handlePageChange} />;
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      case "profile":
      case "my-items":
      case "swap-history":
      case "settings":
        return <ProfilePage onPageChange={handlePageChange} />;
    case "signup": // ✅ signup route
      return <SignupPage onPageChange={handlePageChange} />;
    case "login": // ✅ login route
      return <LoginPage onPageChange={handlePageChange} />;
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <div className="min-h-screen flex flex-col">
              <Header
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
              <main className="flex-1">{renderPage()}</main>
              <Footer />
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
