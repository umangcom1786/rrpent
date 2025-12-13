import { CheckCircle, Users, Award, Clock, Shield, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import aboutTeam from "@/assets/about-team.jpg";

const values = [
  {
    icon: Clock,
    title: "Fast Processing",
    description: "We understand the value of your time and ensure quick turnaround for all services.",
  },
  {
    icon: Shield,
    title: "Transparency",
    description: "No hidden charges, clear communication, and honest dealings throughout.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is our priority. We go the extra mile to help our clients.",
  },
  {
    icon: Award,
    title: "Expertise",
    description: "Years of experience in government documentation and registration services.",
  },
];

const stats = [
  { number: "500+", label: "Happy Clients" },
  { number: "1000+", label: "Documents Processed" },
  { number: "5+", label: "Years Experience" },
  { number: "99%", label: "Success Rate" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-24 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,_hsl(var(--gold))_0%,_transparent_40%)]" />
        </div>
        
        <div className="container-narrow relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4 opacity-0 animate-fade-in">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 opacity-0 animate-fade-in-up animation-delay-100">
              Your Trusted Partner for Government Documentation
            </h1>
            <p className="text-lg text-silver/90 leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
              RRP Enterprises is committed to making government documentation simple, 
              fast, and hassle-free for businesses and individuals.
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-background">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 animate-fade-in-up">
              <img
                src={aboutTeam}
                alt="RRP Enterprises Team"
                className="w-full rounded-2xl shadow-elevated"
              />
            </div>
            
            <div className="opacity-0 animate-fade-in-up animation-delay-200">
              <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-3">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                About RRP Enterprises
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  RRP Enterprises is a trusted provider of government documentation and business 
                  registration services based in Mumbai, Maharashtra. We help individuals and 
                  businesses complete their paperwork quickly, accurately, and without hassle.
                </p>
                <p>
                  Our focus is on transparency, speed, and a customer-first approach. We understand 
                  the complexities of government procedures and work to simplify them for our clients.
                </p>
                <p>
                  Whether you need a Gumasta License, MSME Registration, Rent Agreement, or Food 
                  License, our experienced team ensures your documentation is completed correctly 
                  the first time.
                </p>
              </div>
              
              <div className="mt-8">
                <Button asChild variant="gold" size="lg">
                  <Link to="/contact">
                    Contact Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary/30">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl bg-card shadow-soft border border-border/50 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl md:text-4xl font-bold text-gold mb-1">{stat.number}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-3">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values drive everything we do and ensure you receive the best service
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 rounded-2xl bg-card shadow-card border border-border/50 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-secondary/30">
        <div className="container-narrow">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-3">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Simplifying Government Documentation
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our mission is to bridge the gap between businesses and government procedures. 
              We strive to make documentation accessible, affordable, and efficient for everyone, 
              helping businesses focus on what they do best while we handle the paperwork.
            </p>
            
            <ul className="inline-flex flex-col gap-3 text-left">
              {[
                "Provide accurate and timely documentation services",
                "Maintain complete transparency in pricing and process",
                "Offer professional guidance at every step",
                "Ensure 100% customer satisfaction",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-gold flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-hero">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-silver/90 mb-8 max-w-2xl mx-auto">
            Let us handle your documentation needs while you focus on growing your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="gold" size="xl">
              <a href="tel:+917607931887">
                <Phone className="h-5 w-5" />
                Call Us Now
              </a>
            </Button>
            <Button asChild variant="hero-outline" size="xl">
              <Link to="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
