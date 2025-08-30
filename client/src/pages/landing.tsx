import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Landing() {
  const handleStartPlaying = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-background dark:via-card dark:to-muted">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25"></div>
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 flex items-center justify-center text-4xl animate-pulse">
                  🐾
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center bounce-in">
                  ⭐
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Join the Pack.<br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Protect Your Streets.
              </span><br />
              <span className="text-3xl md:text-5xl text-muted-foreground">Earn Rewards.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Turn community safety into an engaging game! Report incidents, validate reports, stay alert, and climb the leaderboard while making your neighborhood safer. 🏆
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button
                onClick={handleStartPlaying}
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
                data-testid="button-start-playing"
              >
                <span className="mr-2">🚀</span>
                Start Playing Now
              </Button>
              <Button
                variant="outline"
                className="group bg-card hover:bg-accent text-card-foreground border border-border px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                data-testid="button-how-it-works"
              >
                <span className="mr-2">📖</span>
                How It Works
              </Button>
            </div>

            {/* Game Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              <Card className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-2">🏃‍♂️</div>
                  <div className="text-2xl font-bold text-foreground" data-testid="stats-active-users">2,847</div>
                  <div className="text-sm text-muted-foreground">Active Players</div>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-2">📍</div>
                  <div className="text-2xl font-bold text-foreground" data-testid="stats-reports">15,293</div>
                  <div className="text-sm text-muted-foreground">Reports Filed</div>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-2">🏅</div>
                  <div className="text-2xl font-bold text-foreground" data-testid="stats-badges">487</div>
                  <div className="text-sm text-muted-foreground">Badges Earned</div>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-2">🛡️</div>
                  <div className="text-2xl font-bold text-foreground" data-testid="stats-validations">8,912</div>
                  <div className="text-sm text-muted-foreground">Validations</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Game Features */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">🎮 How the Game Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Four fun ways to earn points, unlock badges, and protect your community</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Woof Feature */}
            <Card className="group bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-border">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-200">
                  🐺
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Woof (Report)</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">Spot something suspicious? File a quick report and earn instant Kibble Points! AI automatically classifies the incident type.</p>
                <div className="flex items-center justify-between bg-accent/50 rounded-xl p-3">
                  <span className="font-semibold text-accent-foreground">Reward</span>
                  <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">+10 Points 🦴</span>
                </div>
              </CardContent>
            </Card>

            {/* Sniff Feature */}
            <Card className="group bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-border">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-200">
                  👃
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Sniff (Validate)</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">Help verify others' reports with quick yes/no questions. Your validation helps keep the community data accurate.</p>
                <div className="flex items-center justify-between bg-accent/50 rounded-xl p-3">
                  <span className="font-semibold text-accent-foreground">Reward</span>
                  <span className="bg-green-400 text-green-900 px-3 py-1 rounded-full text-sm font-bold">+5 Points ✅</span>
                </div>
              </CardContent>
            </Card>

            {/* Protect Feature */}
            <Card className="group bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-border">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-200">
                  🛡️
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Protect (Map)</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">View live heatmaps of incident reports. Get bonus points when you acknowledge entering high-risk zones.</p>
                <div className="flex items-center justify-between bg-accent/50 rounded-xl p-3">
                  <span className="font-semibold text-accent-foreground">Reward</span>
                  <span className="bg-orange-400 text-orange-900 px-3 py-1 rounded-full text-sm font-bold">+3 Vigilance 👀</span>
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard Feature */}
            <Card className="group bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-border">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-200">
                  🏆
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Pack Rankings</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">Climb the leaderboard, unlock exclusive badges, and show off your community contribution achievements.</p>
                <div className="flex items-center justify-between bg-accent/50 rounded-xl p-3">
                  <span className="font-semibold text-accent-foreground">Reward</span>
                  <span className="bg-purple-400 text-purple-900 px-3 py-1 rounded-full text-sm font-bold">Badges 🏅</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-lg">🛡️</span>
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">🐾 Watchdog Game</h3>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Making community safety engaging through gamification. Join thousands of players protecting their neighborhoods and earning rewards for vigilance.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-card-foreground mb-4">Game Features</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>🐺 Woof (Report)</li>
                  <li>👃 Sniff (Validate)</li>
                  <li>🛡️ Protect (Map)</li>
                  <li>🏆 Leaderboard</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-card-foreground mb-4">Support</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Help Center</li>
                  <li>Community Guidelines</li>
                  <li>Privacy Policy</li>
                  <li>Contact Us</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border pt-8 mt-8">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <p className="text-muted-foreground text-sm">
                  © 2024 Watchdog Game. Making communities safer, one report at a time.
                </p>
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                  <span className="text-sm text-muted-foreground">Powered by</span>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>🧠 Google NLP</span>
                    <span>•</span>
                    <span>🗺️ Mapbox</span>
                    <span>•</span>
                    <span>⚡ MERN Stack</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
