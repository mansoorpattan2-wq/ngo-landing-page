import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Heart, Users, Briefcase, TrendingUp, Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

/**
 * Modern NGO Landing Page (Full-Stack)
 * Design: Contemporary minimalism with purpose-driven warmth
 * Color Palette: Emerald Green (#10B981) + Sky Blue (#3B82F6) + Teal (#14B8A6)
 * Typography: Poppins (bold headlines) + Inter (readable body)
 * Layout: Asymmetric sections with rounded cards, soft shadows, and smooth interactions
 * 
 * Full-Stack Features:
 * - Dynamic campaigns loaded from database
 * - File storage integration for success story images
 * - Volunteer and donation tracking
 */

export default function Home() {
  const { user } = useAuth();
  const [donationAmount, setDonationAmount] = useState("25");
  const [volunteerFormData, setVolunteerFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    availability: "",
    interests: [] as string[],
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");

  // Fetch campaigns from database
  const { data: campaigns = [] } = trpc.campaigns.list.useQuery();
  const { data: stories = [] } = trpc.stories.list.useQuery();

  const handleDonate = () => {
    toast.success(`Thank you for your donation of $${donationAmount}! Redirecting to secure payment...`);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerFormData.name || !volunteerFormData.email) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success(`Welcome, ${volunteerFormData.name}! We'll contact you soon about volunteer opportunities.`);
    setVolunteerFormData({ name: "", email: "", phone: "", skills: "", availability: "", interests: [] });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast.error("Please enter your email");
      return;
    }
    toast.success("Thank you for subscribing! Check your email for updates.");
    setNewsletterEmail("");
  };

  const toggleInterest = (interest: string) => {
    setVolunteerFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ===== HEADER / NAVIGATION ===== */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <img src="/manus-storage/ngo-logo-mark_cc866a57.png" alt="NGO Logo" className="h-8 w-8" />
            <span className="font-display font-bold text-lg text-primary">GlobalAid</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#impact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Impact</a>
            <a href="#donate" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Donate</a>
            <a href="#volunteer" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Volunteer</a>
            <a href="#campaigns" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Campaigns</a>
            <a href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            {user && <span className="text-sm text-foreground/70">{user.name}</span>}
            <Button className="bg-primary hover:bg-primary/90">Donate Now</Button>
          </div>
        </div>
      </header>

      {/* ===== 1. HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 opacity-30">
          <img src="/manus-storage/hero-background_7fb5982f.png" alt="Hero Background" className="w-full h-full object-cover" />
        </div>
        <div className="relative container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                <span className="text-sm font-semibold text-primary">🌍 Making Global Impact</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Empowering Communities, <span className="gradient-text">Changing Lives</span>
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                We believe in the power of collective action. Through transparent programs and dedicated volunteers, we're building a world where every person has access to opportunity, education, and dignity.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white" onClick={handleDonate}>
                  Donate Now <Heart className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Volunteer With Us <Users className="ml-2 h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs text-foreground/50 pt-2">
                ✓ 100% of donations go directly to programs | ✓ Transparent impact tracking | ✓ Tax-deductible (501c3)
              </p>
            </div>
            <div className="hidden md:block relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
              <div className="relative h-full bg-gradient-to-br from-primary to-accent rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center text-white">
                  <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-80" />
                  <p className="text-sm font-semibold">Your impact multiplies when you give</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. IMPACT STATISTICS ===== */}
      <section id="impact" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact by the Numbers</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Transparency builds trust. Here's exactly how your contributions are making a difference in communities worldwide.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Heart, label: "Lives Impacted", value: "2.4M", description: "Direct beneficiaries across 45 countries" },
              { icon: Users, label: "Active Volunteers", value: "18K", description: "Dedicated changemakers worldwide" },
              { icon: Briefcase, label: "Projects Running", value: "156", description: "Active programs in education, health, environment" },
              { icon: TrendingUp, label: "Funds Raised", value: "$89M", description: "100% allocated to mission-driven work" },
            ].map((stat, idx) => (
              <Card key={idx} className="card-hover border-border/50 shadow-soft">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-primary mb-1">{stat.value}</h3>
                  <p className="font-semibold text-foreground mb-2">{stat.label}</p>
                  <p className="text-sm text-foreground/60">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. DONATION SECTION ===== */}
      <section id="donate" className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Make Your Impact Today</h2>
              <p className="text-foreground/60">
                Choose a donation amount or enter a custom value. Every contribution, no matter the size, creates measurable change.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Donation Options */}
              <Card className="border-border/50 shadow-soft">
                <CardHeader>
                  <CardTitle>Choose Your Donation</CardTitle>
                  <CardDescription>Select a preset amount or customize your gift</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { amount: "5", impact: "Provides clean water for 1 person" },
                      { amount: "25", impact: "Funds 1 hour of tutoring" },
                      { amount: "100", impact: "Supplies medical care for 5 people" },
                      { amount: "500", impact: "Builds 1 school desk" },
                    ].map((option) => (
                      <Button
                        key={option.amount}
                        variant={donationAmount === option.amount ? "default" : "outline"}
                        className={`h-auto flex flex-col items-center py-4 ${
                          donationAmount === option.amount ? "bg-primary text-white" : ""
                        }`}
                        onClick={() => setDonationAmount(option.amount)}
                      >
                        <span className="text-lg font-bold">${option.amount}</span>
                        <span className="text-xs mt-1 text-center">{option.impact}</span>
                      </Button>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Label htmlFor="custom-amount" className="text-sm font-semibold">Custom Amount</Label>
                    <div className="flex gap-2 mt-2">
                      <span className="text-lg font-semibold text-primary">$</span>
                      <Input
                        id="custom-amount"
                        type="number"
                        placeholder="Enter amount"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox defaultChecked />
                      <span className="text-sm">Make this a monthly recurring donation</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox />
                      <span className="text-sm">Make my donation anonymous</span>
                    </label>
                  </div>

                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white mt-6" onClick={handleDonate}>
                    Donate ${donationAmount} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  <div className="pt-4 flex items-center justify-center gap-2 text-xs text-foreground/50">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Secure payment via Stripe • 100% encrypted</span>
                  </div>
                </CardContent>
              </Card>

              {/* Why Donate */}
              <div className="space-y-6">
                <Card className="border-border/50 shadow-soft bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg">Why Your Donation Matters</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { title: "Direct Impact", desc: "100% of your donation funds programs—no overhead." },
                      { title: "Transparent Tracking", desc: "See exactly where your money goes with real-time dashboards." },
                      { title: "Tax Deductible", desc: "Registered 501(c)(3) nonprofit. Receive tax receipt instantly." },
                      { title: "Monthly Updates", desc: "Get stories and impact metrics from the field every month." },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="flex-shrink-0 mt-1">
                          <Check className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{item.title}</p>
                          <p className="text-xs text-foreground/60">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-lg">Payment Methods</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {["Credit Card", "PayPal", "Apple Pay", "Google Pay"].map((method) => (
                        <div key={method} className="p-3 border border-border rounded-lg text-center text-sm font-medium text-foreground/70">
                          {method}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. VOLUNTEER REGISTRATION ===== */}
      <section id="volunteer" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Volunteer Community</h2>
              <p className="text-foreground/60">
                Volunteers are the heart of our mission. Whether you have 2 hours or 20 hours a week, there's a role for you.
              </p>
            </div>

            <Card className="border-border/50 shadow-soft">
              <CardHeader>
                <CardTitle>Volunteer Registration Form</CardTitle>
                <CardDescription>Tell us about yourself and how you'd like to contribute</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={volunteerFormData.name}
                        onChange={(e) => setVolunteerFormData({ ...volunteerFormData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={volunteerFormData.email}
                        onChange={(e) => setVolunteerFormData({ ...volunteerFormData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="+1 (555) 123-4567"
                        value={volunteerFormData.phone}
                        onChange={(e) => setVolunteerFormData({ ...volunteerFormData, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="availability">Availability *</Label>
                      <Select value={volunteerFormData.availability} onValueChange={(value) => setVolunteerFormData({ ...volunteerFormData, availability: value })}>
                        <SelectTrigger id="availability">
                          <SelectValue placeholder="Select availability" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2-5">2-5 hours/week</SelectItem>
                          <SelectItem value="5-10">5-10 hours/week</SelectItem>
                          <SelectItem value="10-20">10-20 hours/week</SelectItem>
                          <SelectItem value="20+">20+ hours/week</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="skills">Skills & Expertise</Label>
                    <Textarea
                      id="skills"
                      placeholder="e.g., Teaching, Medical, Engineering, Social Media, etc."
                      value={volunteerFormData.skills}
                      onChange={(e) => setVolunteerFormData({ ...volunteerFormData, skills: e.target.value })}
                      className="resize-none"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Areas of Interest *</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {["Education", "Healthcare", "Environment", "Community Dev", "Tech", "Admin"].map((interest) => (
                        <label key={interest} className="flex items-center gap-2 cursor-pointer">
                          <Checkbox
                            checked={volunteerFormData.interests.includes(interest)}
                            onCheckedChange={() => toggleInterest(interest)}
                          />
                          <span className="text-sm">{interest}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white" type="submit">
                    Register as Volunteer <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {[
                { title: "Make a Real Difference", desc: "Your time and skills directly impact lives in communities that need it most." },
                { title: "Build Your Network", desc: "Connect with passionate changemakers from around the world." },
                { title: "Flexible Opportunities", desc: "Remote, in-person, or hybrid roles available year-round." },
              ].map((item, idx) => (
                <Card key={idx} className="border-border/50 shadow-soft">
                  <CardContent className="pt-6">
                    <p className="font-semibold mb-2">{item.title}</p>
                    <p className="text-sm text-foreground/60">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. CURRENT CAMPAIGNS (DYNAMIC FROM DB) ===== */}
      <section id="campaigns" className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Active Campaigns</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              See what we're working on right now. Your support directly funds these urgent initiatives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {campaigns.length > 0 ? campaigns.map((campaign) => {
              const percentage = (parseFloat(campaign.raised.toString()) / parseFloat(campaign.goal.toString())) * 100;
              return (
                <Card key={campaign.id} className="card-hover border-border/50 shadow-soft overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-4xl">{campaign.emoji}</span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        campaign.urgency === "High Priority" ? "bg-orange-100 text-orange-700" :
                        campaign.urgency === "Urgent" ? "bg-red-100 text-red-700" :
                        campaign.urgency === "Critical" ? "bg-red-100 text-red-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {campaign.urgency}
                      </span>
                    </div>
                    <CardTitle className="text-lg">{campaign.title}</CardTitle>
                    <CardDescription>{campaign.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-semibold">${campaign.raised.toLocaleString()} raised</span>
                        <span className="text-foreground/60">${campaign.goal.toLocaleString()} goal</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                      <p className="text-xs text-foreground/60 mt-2">{Math.round(percentage)}% funded</p>
                    </div>
                    <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-white">
                      Support This Campaign
                    </Button>
                  </CardContent>
                </Card>
              );
            }) : (
              <div className="col-span-2 text-center py-12">
                <p className="text-foreground/60">No campaigns yet. Check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== 6. SUCCESS STORIES (DYNAMIC FROM DB) ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Real people, real impact. These stories show what's possible when communities come together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {stories.length > 0 ? stories.map((story: any) => (
              <Card key={story.id} className="card-hover border-border/50 shadow-soft overflow-hidden">
                <div className="aspect-video overflow-hidden bg-muted">
                  <img src={story.imageUrl} alt={story.title} className="w-full h-full object-cover" />
                </div>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="font-bold text-lg mb-2">{story.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{story.description}</p>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-semibold text-primary">{story.location}</p>
                  </div>
                </CardContent>
              </Card>
            )) : (
              <div className="col-span-2 text-center py-12">
                <p className="text-foreground/60">No success stories yet. Check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== 7. TESTIMONIALS ===== */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What People Say</h2>
            <p className="text-foreground/60">Trusted by donors, volunteers, and communities worldwide</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "I've been donating for 3 years. The transparency and impact reports make me confident my money is making real change.",
                author: "Sarah M.",
                role: "Monthly Donor",
                avatar: "👩",
              },
              {
                quote: "Volunteering with this organization changed my life. I've built friendships and skills while helping communities in need.",
                author: "James T.",
                role: "Active Volunteer",
                avatar: "👨",
              },
              {
                quote: "The education program gave my daughter a future. I'm grateful every day for this opportunity.",
                author: "Maria L.",
                role: "Program Beneficiary",
                avatar: "👩‍🦱",
              },
            ].map((testimonial, idx) => (
              <Card key={idx} className="border-border/50 shadow-soft">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                  <p className="text-foreground/80 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3 pt-2">
                    <span className="text-2xl">{testimonial.avatar}</span>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.author}</p>
                      <p className="text-xs text-foreground/60">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. CONTACT & NEWSLETTER ===== */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
                <p className="text-foreground/60">Have questions? We'd love to hear from you. Reach out anytime.</p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: MapPin, label: "Address", value: "123 Impact Street, Global City, GC 12345" },
                  { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
                  { icon: Mail, label: "Email", value: "hello@globalaid.org" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{item.label}</p>
                      <p className="text-foreground/70 text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <p className="font-semibold mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, label: "Facebook" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Linkedin, label: "LinkedIn" },
                    { icon: Instagram, label: "Instagram" },
                  ].map((social, idx) => (
                    <a key={idx} href="#" className="p-3 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors">
                      <social.icon className="h-5 w-5 text-primary" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div>
              <Card className="border-border/50 shadow-soft">
                <CardHeader>
                  <CardTitle>Subscribe to Our Newsletter</CardTitle>
                  <CardDescription>Get monthly impact updates and inspiring stories directly in your inbox</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="newsletter-email">Email Address</Label>
                      <Input
                        id="newsletter-email"
                        type="email"
                        placeholder="your@email.com"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-semibold">Interests (optional)</p>
                      <div className="space-y-2">
                        {["Monthly Impact Reports", "Volunteer Opportunities", "Campaign Updates"].map((interest) => (
                          <label key={interest} className="flex items-center gap-2 cursor-pointer">
                            <Checkbox />
                            <span className="text-sm">{interest}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white" type="submit">
                      Subscribe <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <p className="text-xs text-foreground/50 text-center">
                      We respect your privacy. Unsubscribe anytime.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 9. FOOTER ===== */}
      <footer className="bg-foreground text-white py-12 md:py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/manus-storage/ngo-logo-mark_cc866a57.png" alt="NGO Logo" className="h-6 w-6 invert" />
                <span className="font-display font-bold">GlobalAid</span>
              </div>
              <p className="text-sm text-white/70">Empowering communities and changing lives through transparent, measurable impact.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {["About Us", "Our Programs", "Impact Reports", "Careers"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/70 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                {["Blog", "FAQ", "Contact", "Media Kit"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/70 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                {["Privacy Policy", "Terms of Service", "Accessibility", "Certifications"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/70 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-white/60">© 2024 GlobalAid. All rights reserved. | Registered 501(c)(3) Nonprofit</p>
              <div className="flex gap-4 text-xs text-white/60">
                <span>✓ Charity Navigator Certified</span>
                <span>✓ GiveWell Recommended</span>
                <span>✓ Tax Deductible</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
