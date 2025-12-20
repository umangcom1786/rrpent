import { CheckCircle, Users, Award, Clock, Shield, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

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
      <section className="py-12 md:py-20 bg-light-blue">
        <div className="container-narrow">
          <div className="max-w-3xl">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4 opacity-0 animate-fade-in">
              About Us
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 opacity-0 animate-fade-in-up animation-delay-100">
              Your Trusted Partner for Government Documentation
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
              RRP Enterprises is committed to making government documentation simple, 
              fast, and hassle-free for businesses and individuals.
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-background">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-light-blue rounded-3xl p-8 opacity-0 animate-fade-in-up">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-blue-accent/20 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-primary mx-auto flex items-center justify-center mb-4">
                    <Users className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <p className="text-foreground font-semibold">Professional Team</p>
                </div>
              </div>
            </div>
            
            <div className="opacity-0 animate-fade-in-up animation-delay-200">
              <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2">
                Who We Are
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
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
                <Button asChild variant="coral" size="lg">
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
      <section className="py-12 bg-primary">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1">{stat.number}</p>
                <p className="text-sm text-primary-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-background">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2">
              Our Values
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values drive everything we do and ensure you receive the best service
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 rounded-2xl bg-card border border-border shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-light-blue flex items-center justify-center mb-4">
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
      <section className="py-16 bg-light-blue">
        <div className="container-narrow">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2">
              Our Mission
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Simplifying Government Documentation
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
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
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dark-grey">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
            Let us handle your documentation needs while you focus on growing your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="coral" size="xl">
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
