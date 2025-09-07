import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Leaf, Instagram, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary text-primary-foreground p-2 rounded-full">
                <Leaf className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-primary">ReWear</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Join our community in reducing textile waste by swapping, sharing, 
              and discovering pre-loved clothing. Together, we're making fashion more sustainable.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="justify-start p-0 h-auto">
                How It Works
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto">
                Browse Items
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto">
                List an Item
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto">
                Community Guidelines
              </Button>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="justify-start p-0 h-auto">
                Help Center
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto">
                Contact Us
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto">
                Safety Tips
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto">
                Report an Issue
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2025 ReWear. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Button variant="ghost" className="text-sm p-0 h-auto">
              Privacy Policy
            </Button>
            <Button variant="ghost" className="text-sm p-0 h-auto">
              Terms of Service
            </Button>
            <Button variant="ghost" className="text-sm p-0 h-auto">
              Cookie Policy
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}