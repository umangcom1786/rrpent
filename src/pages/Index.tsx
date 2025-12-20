import { Phone, MessageCircle, ArrowRight, CheckCircle, Store, Building2, FileText, UtensilsCrossed, Search, Users, Shield, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ServiceCard from "@/components/services/ServiceCard";
import ReviewCard from "@/components/reviews/ReviewCard";

const services = [
  {
    icon: Store,
    title: "Gumasta License (Shop Act Registration)",
    description: "Quick Shop Act Registration with full documentation & verification for your business.",
  },
  {
    icon: Building2,
    title: "Udyam / MSME Registration",
    description: "Fast registration for small businesses & startups with certificate support.",
  },
  {
    icon: FileText,
    title: "Rent Agreement Documentation",
    description: "Digital & offline rent agreement drafting, notarization & verification.",
  },
  {
    icon: UtensilsCrossed,
    title: "Food License (FSSAI Registration)",
    description: "FSSAI Basic, State & Central food license registration for food businesses.",
  },
];

const whyChooseUs = [
  { icon: Clock, text: "Fast processing within promised timelines" },
  { icon: Shield, text: "Verified & error-free documentation" },
  { icon: Users, text: "Professional support throughout the process" },
  { icon: CheckCircle, text: "Affordable and transparent charges" },
];

const reviews = [
  {
    name: "Rajesh Sharma",
    review: "Excellent service! Got my Gumasta license within 3 days. Very professional team and great communication throughout the process.",
    rating: 5,
    location: "Mumbai, Maharashtra",
  },
  {
    name: "Priya Patel",
    review: "RRP Enterprises helped me with my MSME registration. The process was smooth and hassle-free. Highly recommended!",
    rating: 5,
    location: "Thane, Maharashtra",
  },
  {
    name: "Amit Kumar",
    review: "Best documentation service in Mumbai. They handled my food license application professionally. Very trustworthy.",
    rating: 5,
    location: "Andheri, Mumbai",
  },
  {
    name: "Sunita Desai",
    review: "Quick and reliable rent agreement service. The team is very helpful and the charges are reasonable.",
    rating: 5,
    location: "Saki Naka, Mumbai",
  },
];

const stats = [
  { number: "₹10L+", label: "Saved for Customers" },
  { number: "500+", label: "Documents Processed" },
  { number: "99%", label: "Success Rate" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section - NoBroker Style */}
      <section className="relative bg-background py-12 md:py-20">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-blue text-primary text-sm font-medium mb-6 opacity-0 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Fast • Reliable • Professional
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6 opacity-0 animate-fade-in-up animation-delay-100">
                Government Documentation{" "}
                <span className="text-primary">Made Simple</span>
              </h1>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
                Gumasta • Udyam/MSME • Rent Agreement • Food License – All in One Place. 
                Skip the hassle, save time & money with our professional documentation services.
              </p>
              
              {/* Search-like CTA */}
              <div className="bg-card border border-border rounded-2xl p-4 shadow-card mb-6 opacity-0 animate-fade-in-up animation-delay-300">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-secondary rounded-xl">
                    <Search className="h-5 w-5 text-muted-foreground" />
                    <span className="text-muted-foreground">What service do you need?</span>
                  </div>
                  <Button asChild variant="coral" size="lg" className="shrink-0">
                    <Link to="/services">
                      Explore Services
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 opacity-0 animate-fade-in-up animation-delay-400">
                <Button asChild variant="coral" size="lg">
                  <a href="tel:+917607931887">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="https://wa.me/917607931887" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </div>

            {/* Stats Cards - NoBroker Style */}
            <div className="relative opacity-0 animate-fade-in animation-delay-300">
              <div className="bg-light-blue rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-accent/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                
                <h3 className="text-lg font-semibold text-foreground mb-6 relative z-10">We Make A Difference</h3>
                
                <div className="grid grid-cols-3 gap-4 relative z-10">
                  {stats.map((stat, index) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.number}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-border/50 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                      {["RS", "PP", "AK", "SD"].map((initials, i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-medium border-2 border-background">
                          {initials}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">500+</span> happy customers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-light-blue">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2 opacity-0 animate-fade-in">
              What We Offer
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 opacity-0 animate-fade-in animation-delay-100">
              Our Core Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in animation-delay-200">
              Complete documentation and registration services for businesses and individuals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 100 + 200}
              />
            ))}
          </div>
          
          <div className="text-center mt-10 opacity-0 animate-fade-in animation-delay-500">
            <Button asChild variant="coral" size="lg">
              <Link to="/services">
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2">
                Why RRP Enterprises
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Why Customers Trust Us
              </h2>
              <p className="text-muted-foreground mb-8">
                With years of experience in government documentation services, we ensure 
                hassle-free registration and licensing for your business needs.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item, index) => (
                  <div
                    key={item.text}
                    className="flex items-start gap-3 p-4 rounded-xl bg-light-blue opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-sm text-foreground font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
              
              <Button asChild variant="coral" size="lg" className="mt-8">
                <Link to="/contact">Get Started Today</Link>
              </Button>
            </div>
            
            <div className="relative">
              <div className="bg-light-blue rounded-3xl p-8">
                <div className="space-y-4">
                  {[
                    { label: "Avoid Middlemen", desc: "Direct professional service, no hidden charges" },
                    { label: "Free Consultation", desc: "Get expert advice before you start" },
                    { label: "End-to-End Support", desc: "We handle everything from start to finish" },
                  ].map((item, i) => (
                    <div key={item.label} className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-soft">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{item.label}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-light-blue">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2">
              Testimonials
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Our Customers Love Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trusted by hundreds of businesses across Mumbai for documentation services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {reviews.map((review, index) => (
              <ReviewCard
                key={review.name}
                name={review.name}
                review={review.review}
                rating={review.rating}
                location={review.location}
                delay={index * 100}
              />
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/reviews">
                See All Reviews
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-dark-grey">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
            Let us handle your documentation needs while you focus on growing your business. 
            Get in touch today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="coral" size="xl">
              <a href="tel:+917607931887">
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </Button>
            <Button asChild variant="hero-outline" size="xl">
              <Link to="/contact">Request Callback</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
