import { Star, Quote, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const reviews = [
  {
    name: "Rajesh Sharma",
    review: "Excellent service! Got my Gumasta license within 3 days. Very professional team and great communication throughout the process. The team was always available to answer my questions. Highly recommended for any documentation needs!",
    rating: 5,
    location: "Mumbai, Maharashtra",
    service: "Gumasta License",
  },
  {
    name: "Priya Patel",
    review: "RRP Enterprises helped me with my MSME registration. The process was smooth and hassle-free. They guided me through every step and the certificate was delivered faster than expected. Will definitely use their services again.",
    rating: 5,
    location: "Thane, Maharashtra",
    service: "MSME Registration",
  },
  {
    name: "Amit Kumar",
    review: "Best documentation service in Mumbai. They handled my food license application professionally. The team is knowledgeable about all FSSAI requirements and made the entire process stress-free. Very trustworthy.",
    rating: 5,
    location: "Andheri, Mumbai",
    service: "Food License",
  },
  {
    name: "Sunita Desai",
    review: "Quick and reliable rent agreement service. The team is very helpful and the charges are reasonable. They came to my location for document collection and delivered the registered agreement within 2 days.",
    rating: 5,
    location: "Saki Naka, Mumbai",
    service: "Rent Agreement",
  },
  {
    name: "Vikram Singh",
    review: "I was struggling to get my shop act license for months. RRP Enterprises made it happen in just 5 days! Their expertise and connections helped me navigate the entire process smoothly. Exceptional service!",
    rating: 5,
    location: "Kurla, Mumbai",
    service: "Gumasta License",
  },
  {
    name: "Meera Joshi",
    review: "Got my FSSAI Central License through RRP Enterprises. The team understood my business requirements and helped me choose the right type of license. Very professional and timely service.",
    rating: 5,
    location: "Powai, Mumbai",
    service: "Food License",
  },
  {
    name: "Rahul Mehta",
    review: "Outstanding experience with RRP Enterprises for my Udyam registration. The entire process was online and they handled everything efficiently. Received my certificate the same day!",
    rating: 5,
    location: "Malad, Mumbai",
    service: "MSME Registration",
  },
  {
    name: "Kavita Nair",
    review: "Professional and trustworthy service. They helped me with rent agreement and shop registration together. Reasonable pricing and excellent customer support. Thank you RRP Enterprises!",
    rating: 5,
    location: "Ghatkopar, Mumbai",
    service: "Multiple Services",
  },
];

const Reviews = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-24 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--gold))_0%,_transparent_40%)]" />
        </div>
        
        <div className="container-narrow relative z-10 text-center">
          <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4 opacity-0 animate-fade-in">
            Client Testimonials
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 opacity-0 animate-fade-in-up animation-delay-100">
            What Our Clients Say
          </h1>
          <p className="text-lg text-silver/90 max-w-2xl mx-auto opacity-0 animate-fade-in-up animation-delay-200">
            Don't just take our word for it. Here's what our satisfied customers have to say 
            about their experience with RRP Enterprises.
          </p>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-8 bg-gold">
        <div className="container-narrow">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-5 w-5 text-navy fill-navy" />
                ))}
              </div>
              <span className="text-navy font-bold">5.0 Rating</span>
            </div>
            <div className="h-6 w-px bg-navy/30 hidden md:block" />
            <p className="text-navy font-medium">500+ Happy Customers</p>
            <div className="h-6 w-px bg-navy/30 hidden md:block" />
            <p className="text-navy font-medium">99% Satisfaction Rate</p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-background">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <div
                key={review.name}
                className="relative p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Quote Icon */}
                <Quote className="absolute top-4 right-4 h-8 w-8 text-gold/20" />
                
                {/* Service Tag */}
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                  {review.service}
                </span>
                
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-5 w-5",
                        i < review.rating ? "text-gold fill-gold" : "text-border"
                      )}
                    />
                  ))}
                </div>
                
                {/* Review Text */}
                <p className="text-foreground/80 leading-relaxed mb-6">
                  "{review.review}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-royal flex items-center justify-center">
                    <span className="text-primary-foreground font-bold">
                      {review.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Join Our Satisfied Customers
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the same professional service that has earned us 5-star reviews 
            from hundreds of customers across Mumbai.
          </p>
          <Button asChild variant="gold" size="xl">
            <Link to="/contact">
              Get Started Today
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Reviews;
