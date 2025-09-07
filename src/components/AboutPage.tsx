import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, 
  Users, 
  Recycle, 
  Target,
  Award,
  Globe
} from "lucide-react";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About ReWear</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're on a mission to pause fast fashion and create a more sustainable future 
            through community-driven clothing swaps.
          </p>
        </div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="p-8">
              <Heart className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Simple</h3>
              <p className="text-muted-foreground">
                Easy-to-use platform that makes clothing swaps effortless and enjoyable for everyone.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-8">
              <Recycle className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Sustainable</h3>
              <p className="text-muted-foreground">
                Reducing textile waste by giving clothes a second life and extending their lifecycle.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-8">
              <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-4">Community Driven</h3>
              <p className="text-muted-foreground">
                Building connections between like-minded individuals who care about sustainable fashion.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Story Section */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Story</h2>
          <div className="text-lg text-muted-foreground space-y-6 max-w-3xl mx-auto">
            <p>
              ReWear was born from a simple observation: most of us have clothes we no longer wear, 
              while constantly wanting something new. The fashion industry produces over 100 billion 
              garments annually, with most ending up in landfills within a year.
            </p>
            <p>
              We believed there had to be a better way. What if we could create a platform where 
              people could easily exchange clothes they no longer need for items that spark joy? 
              What if we could build a community around sustainable fashion choices?
            </p>
            <p>
              Today, ReWear connects thousands of users who have collectively saved tons of textile 
              waste from landfills while discovering amazing pre-loved pieces. Every swap is a step 
              toward a more sustainable fashion future.
            </p>
          </div>
        </div>

        {/* Impact Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <Target className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Our Goal</h3>
            <p className="text-muted-foreground">
              To create a world where fashion is circular, sustainable, and accessible to everyone.
            </p>
          </div>
          
          <div className="text-center">
            <Award className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Our Values</h3>
            <p className="text-muted-foreground">
              Sustainability, community, transparency, and making fashion accessible for all.
            </p>
          </div>
          
          <div className="text-center">
            <Globe className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Our Vision</h3>
            <p className="text-muted-foreground">
              A global community where every piece of clothing gets multiple lives and fashion waste is eliminated.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Join the Movement</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Be part of the solution. Start swapping today and help us create a more sustainable future.
          </p>
          <div className="text-4xl font-bold text-primary mb-2">42.3 tons</div>
          <div className="text-muted-foreground">of textile waste prevented so far</div>
        </div>
      </div>
    </div>
  );
}