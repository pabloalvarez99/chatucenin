import { MessageCircle, Users, Shield, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <MessageCircle className="h-12 w-12 text-primary mr-3" />
            <h1 className="text-4xl md:text-6xl font-bold">ChatUCenin</h1>
          </div>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with your UCN community through secure, real-time chat. 
            Join academic discussions, make friends, or chat anonymously.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>University Verified</CardTitle>
              <CardDescription>
                Exclusive access for UCN students with @alumnos.ucn.cl email verification
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Anonymous & Public</CardTitle>
              <CardDescription>
                Choose between your real identity or anonymous mode for different conversations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Real-time Chat</CardTitle>
              <CardDescription>
                Instant messaging with real-time updates and typing indicators
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Room Types Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-8">Room Categories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/50">
              <CardHeader>
                <CardTitle className="text-blue-600 dark:text-blue-400">Academic</CardTitle>
                <CardDescription>
                  Study groups, project discussions, and academic help
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/50">
              <CardHeader>
                <CardTitle className="text-green-600 dark:text-green-400">Social</CardTitle>
                <CardDescription>
                  General conversations, events, and community building
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-purple-200 bg-purple-50/50 dark:border-purple-800 dark:bg-purple-950/50">
              <CardHeader>
                <CardTitle className="text-purple-600 dark:text-purple-400">Anonymous</CardTitle>
                <CardDescription>
                  Private discussions with anonymous usernames
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-950/50">
              <CardHeader>
                <CardTitle className="text-gray-600 dark:text-gray-400">General</CardTitle>
                <CardDescription>
                  Open discussions and general university topics
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* Getting Started Section */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Ready to Get Started?</CardTitle>
            <CardDescription className="text-center">
              Join the UCN community and start chatting with your fellow students
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center font-semibold">1</span>
                Sign up with your @alumnos.ucn.cl email
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center font-semibold">2</span>
                Choose your display name or go anonymous
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center font-semibold">3</span>
                Join rooms and start chatting
              </div>
            </div>
            <Button size="lg" className="mt-6 text-lg px-8">
              Sign Up Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
