import { Phone, MessageCircle, ArrowRight, CheckCircle, Store, Building2, FileText, UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ServiceCard from "@/components/services/ServiceCard";
import ReviewCard from "@/components/reviews/ReviewCard";
import heroBg from "@/assets/hero-bg.jpg";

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
  "Fast processing within promised timelines",
  "Verified & error-free documentation",
  "Affordable and transparent charges",
  "Professional support throughout the process",
  "End-to-end assistance from start to finish",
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

const detailedServices = [
  {
    icon: Store,
    title: "Gumasta License",
    subtitle: "Shop Act Registration",
    benefits: [
      "Legal authorization to operate your shop/business",
      "Required for opening bank accounts",
      "Essential for various government schemes",
      "Protects employee rights",
    ],
    documents: [
      "PAN Card & Aadhaar Card",
      "Passport size photos",
      "Rent Agreement / Ownership proof",
      "Electricity bill",
    ],
    process: [
      "Submit required documents",
      "Application filing at labor office",
      "Verification process",
      "License issuance (3-7 days)",
    ],
  },
  {
    icon: Building2,
    title: "Udyam / MSME Registration",
    subtitle: "Micro, Small & Medium Enterprises",
    benefits: [
      "Access to government subsidies & schemes",
      "Priority sector lending benefits",
      "Collateral-free loans",
      "Tax exemptions and rebates",
    ],
    documents: [
      "Aadhaar Card of proprietor",
      "PAN Card details",
      "Business address proof",
      "Bank account details",
    ],
    process: [
      "Online application submission",
      "Aadhaar verification",
      "Document verification",
      "Certificate issuance (instant to 2 days)",
    ],
  },
  {
    icon: FileText,
    title: "Rent Agreement",
    subtitle: "Documentation Service",
    benefits: [
      "Legally binding document",
      "Protects landlord & tenant rights",
      "Required for address proof",
      "Essential for business registration",
    ],
    documents: [
      "ID proof of both parties",
      "Property documents",
      "Passport size photos",
      "Previous agreement (if renewal)",
    ],
    process: [
      "Document drafting",
      "Stamp duty payment",
      "Notarization",
      "Registration (if required)",
    ],
  },
  {
    icon: UtensilsCrossed,
    title: "Food License (FSSAI)",
    subtitle: "Food Safety Registration",
    benefits: [
      "Legal authorization for food business",
      "Builds customer trust",
      "Avoids legal penalties",
      "Required for food delivery platforms",
    ],
    types: [
      { name: "Basic Registration", desc: "For small businesses (turnover < 12 Lakhs)" },
      { name: "State License", desc: "For medium businesses (turnover 12-20 Crores)" },
      { name: "Central License", desc: "For large businesses (turnover > 20 Crores)" },
    ],
    documents: [
      "ID & Address proof",
      "Business registration proof",
      "Food safety plan",
      "NOC from local authority",
    ],
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroBg}
            alt="Professional documentation services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/60" />
        
        <div className="container-narrow relative z-10 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium mb-6 opacity-0 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Fast • Reliable • Professional
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 opacity-0 animate-fade-in-up animation-delay-100">
              Fast & Reliable Government{" "}
              <span className="text-gradient">Documentation Services</span>
            </h1>
            
            <p className="text-lg md:text-xl text-silver/90 mb-8 leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
              Gumasta • Udyam/MSME • Rent Agreement • Food License – All in One Place. 
              Professional support for all your business registration needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up animation-delay-300">
              <Button asChild variant="gold" size="xl">
                <a href="tel:+917607931887">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <a href="https://wa.me/917607931887" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-background">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-3 opacity-0 animate-fade-in">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 opacity-0 animate-fade-in animation-delay-100">
              Our Core Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in animation-delay-200">
              Complete documentation and registration services for businesses and individuals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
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
            <Button asChild variant="default" size="lg">
              <Link to="/services">
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-secondary/30">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-3">
              Detailed Information
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Complete Service Details
            </h2>
          </div>
          
          <div className="space-y-8">
            {detailedServices.map((service, index) => (
              <div
                key={service.title}
                className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary flex items-center justify-center">
                      <service.icon className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground">{service.title}</h3>
                      <p className="text-muted-foreground">{service.subtitle}</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Benefits */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        Benefits
                      </h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Documents */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        Required Documents
                      </h4>
                      <ul className="space-y-2">
                        {service.documents.map((doc) => (
                          <li key={doc} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <FileText className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Process or Types */}
                    <div>
                      {service.process ? (
                        <>
                          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-royal" />
                            Process
                          </h4>
                          <ol className="space-y-2">
                            {service.process.map((step, i) => (
                              <li key={step} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-royal/10 text-royal text-xs flex items-center justify-center font-medium">
                                  {i + 1}
                                </span>
                                {step}
                              </li>
                            ))}
                          </ol>
                        </>
                      ) : service.types ? (
                        <>
                          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-royal" />
                            License Types
                          </h4>
                          <ul className="space-y-3">
                            {service.types.map((type) => (
                              <li key={type.name} className="text-sm">
                                <span className="font-medium text-foreground">{type.name}</span>
                                <p className="text-muted-foreground text-xs mt-0.5">{type.desc}</p>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-3">
                Why RRP Enterprises
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why Customers Trust RRP Enterprises
              </h2>
              <p className="text-muted-foreground mb-8">
                With years of experience in government documentation services, we ensure 
                hassle-free registration and licensing for your business needs.
              </p>
              
              <ul className="space-y-4">
                {whyChooseUs.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-gold" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button asChild variant="gold" size="lg" className="mt-8">
                <Link to="/contact">Get Started Today</Link>
              </Button>
            </div>
            
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={heroBg}
                  alt="Professional documentation"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              </div>
              
              {/* Stats cards */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-elevated p-4 border border-border/50">
                <p className="text-3xl font-bold text-gold">500+</p>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-card rounded-xl shadow-elevated p-4 border border-border/50">
                <p className="text-3xl font-bold text-primary">99%</p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-3">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trusted by hundreds of businesses across Mumbai for documentation services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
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
                View All Reviews
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_hsl(var(--gold))_0%,_transparent_50%)]" />
        </div>
        
        <div className="container-narrow relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-silver/90 mb-8 max-w-2xl mx-auto">
            Contact us today for fast and reliable documentation services. 
            Our team is ready to assist you with all your registration needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="gold" size="xl">
              <a href="tel:+917607931887">
                <Phone className="h-5 w-5" />
                Call: +91 76079 31887
              </a>
            </Button>
            <Button asChild variant="hero-outline" size="xl">
              <Link to="/contact">
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
