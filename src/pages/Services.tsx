import { Store, Building2, FileText, UtensilsCrossed, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Store,
    title: "Gumasta License",
    subtitle: "Shop Act Registration",
    description: "The Gumasta License, also known as Shop Act License, is mandatory for any establishment engaged in commercial activities. It provides legal authorization to operate your shop or business.",
    benefits: [
      "Legal authorization to operate your business",
      "Required for opening business bank accounts",
      "Essential for various government schemes",
      "Protects employee rights and welfare",
      "Mandatory for GST registration",
      "Builds credibility with customers",
    ],
    documents: [
      "PAN Card & Aadhaar Card of proprietor/partners",
      "Passport size photographs",
      "Rent Agreement or ownership proof of premises",
      "Electricity bill of the shop",
      "Partnership deed (if applicable)",
      "Shop photos (interior & exterior)",
    ],
    process: [
      { step: "Document Collection", desc: "Submit all required documents to our team" },
      { step: "Application Filing", desc: "We file the application at the labor office" },
      { step: "Verification", desc: "Authorities verify the submitted documents" },
      { step: "License Issuance", desc: "Receive your Gumasta license (3-7 working days)" },
    ],
    timeline: "3-7 working days",
  },
  {
    icon: Building2,
    title: "Udyam / MSME Registration",
    subtitle: "Micro, Small & Medium Enterprises",
    description: "Udyam Registration is the government's initiative to register and recognize small and medium businesses. It provides access to various schemes, subsidies, and benefits.",
    benefits: [
      "Access to government subsidies & schemes",
      "Priority sector lending from banks",
      "Collateral-free loans under CGTMSE",
      "Tax exemptions and rebates",
      "Protection against delayed payments",
      "Lower electricity bills (in some states)",
    ],
    documents: [
      "Aadhaar Card of proprietor/partners/directors",
      "PAN Card of business entity",
      "Business address proof",
      "Bank account details with IFSC",
      "Details of business activities",
      "Investment and turnover details",
    ],
    process: [
      { step: "Information Collection", desc: "Gather all business and owner details" },
      { step: "Online Application", desc: "Submit application on Udyam portal" },
      { step: "Aadhaar Verification", desc: "OTP-based Aadhaar verification" },
      { step: "Certificate Issuance", desc: "Receive Udyam certificate (instant to 2 days)" },
    ],
    timeline: "Instant to 2 days",
  },
  {
    icon: FileText,
    title: "Rent Agreement",
    subtitle: "Documentation & Registration Service",
    description: "A rent agreement is a legal contract between landlord and tenant. We provide complete rent agreement services including drafting, stamping, notarization, and registration.",
    benefits: [
      "Legally binding document for both parties",
      "Protects landlord & tenant rights",
      "Valid address proof for various purposes",
      "Essential for business registration",
      "Required for utility connections",
      "Helps in dispute resolution",
    ],
    documents: [
      "ID proof of landlord and tenant (Aadhaar/PAN)",
      "Property ownership documents",
      "Passport size photos of both parties",
      "Previous agreement (for renewal)",
      "Property tax receipt",
      "Society NOC (if applicable)",
    ],
    process: [
      { step: "Document Drafting", desc: "We prepare the agreement as per your terms" },
      { step: "Stamp Duty Payment", desc: "Calculate and pay appropriate stamp duty" },
      { step: "Notarization", desc: "Get the agreement notarized" },
      { step: "Registration", desc: "Register at Sub-Registrar office (if required)" },
    ],
    timeline: "1-3 days",
  },
  {
    icon: UtensilsCrossed,
    title: "Food License (FSSAI)",
    subtitle: "Food Safety & Standards Registration",
    description: "FSSAI License is mandatory for anyone involved in food business - manufacturing, storage, transportation, or sale. We help you get the right type of license for your business.",
    benefits: [
      "Legal authorization for food business",
      "Builds customer trust and credibility",
      "Avoids legal penalties and closures",
      "Required for food delivery platforms",
      "Enables participation in tenders",
      "Access to business expansion opportunities",
    ],
    types: [
      {
        name: "Basic Registration",
        turnover: "< ₹12 Lakhs/year",
        description: "For small food businesses, petty retailers, and home-based food businesses",
      },
      {
        name: "State License",
        turnover: "₹12 Lakhs - ₹20 Crores/year",
        description: "For medium-sized food businesses operating within a single state",
      },
      {
        name: "Central License",
        turnover: "> ₹20 Crores/year",
        description: "For large food businesses, importers, and multi-state operations",
      },
    ],
    documents: [
      "ID & Address proof of proprietor",
      "Business registration documents",
      "Food safety management plan",
      "NOC from local municipal authority",
      "List of food products",
      "Layout plan of the premises",
    ],
    process: [
      { step: "Assessment", desc: "Determine the right license type for your business" },
      { step: "Document Preparation", desc: "Compile all required documents" },
      { step: "Application Filing", desc: "Submit application on FSSAI portal" },
      { step: "License Issuance", desc: "Receive FSSAI license (7-30 days)" },
    ],
    timeline: "7-30 days (varies by license type)",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-24 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_hsl(var(--gold))_0%,_transparent_40%)]" />
        </div>
        
        <div className="container-narrow relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4 opacity-0 animate-fade-in">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 opacity-0 animate-fade-in-up animation-delay-100">
              Government Documentation & Registration Services
            </h1>
            <p className="text-lg text-silver/90 leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
              Complete documentation support for Gumasta License, Udyam/MSME Registration, 
              Rent Agreements, and Food License. Fast, reliable, and professional service.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-background">
        <div className="container-narrow">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.title}
                id={service.title.toLowerCase().replace(/\s+/g, "-")}
                className="scroll-mt-24"
              >
                <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  {/* Header */}
                  <div className="bg-gradient-to-r from-primary to-royal p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                        <service.icon className="h-7 w-7 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground">{service.title}</h2>
                        <p className="text-silver/80">{service.subtitle}</p>
                        {service.timeline && (
                          <span className="inline-block mt-2 px-3 py-1 rounded-full bg-gold/20 text-gold text-sm font-medium">
                            Timeline: {service.timeline}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 md:p-8">
                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {/* Benefits */}
                      <div>
                        <h3 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-gold" />
                          Key Benefits
                        </h3>
                        <ul className="space-y-3">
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
                        <h3 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-primary" />
                          Required Documents
                        </h3>
                        <ul className="space-y-3">
                          {service.documents.map((doc) => (
                            <li key={doc} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <FileText className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                              {doc}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Process */}
                      <div>
                        <h3 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-royal" />
                          Our Process
                        </h3>
                        <ol className="space-y-4">
                          {service.process.map((step, i) => (
                            <li key={step.step} className="flex items-start gap-3">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-royal text-primary-foreground text-xs flex items-center justify-center font-bold">
                                {i + 1}
                              </span>
                              <div>
                                <p className="font-medium text-foreground text-sm">{step.step}</p>
                                <p className="text-xs text-muted-foreground">{step.desc}</p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                    
                    {/* FSSAI License Types */}
                    {service.types && (
                      <div className="mt-8 pt-8 border-t border-border">
                        <h3 className="font-semibold text-lg text-foreground mb-4">License Types</h3>
                        <div className="grid md:grid-cols-3 gap-4">
                          {service.types.map((type) => (
                            <div key={type.name} className="p-4 rounded-xl bg-secondary/50 border border-border/50">
                              <h4 className="font-semibold text-foreground">{type.name}</h4>
                              <p className="text-sm text-gold font-medium mb-2">{type.turnover}</p>
                              <p className="text-xs text-muted-foreground">{type.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* CTA */}
                    <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
                      <Button asChild variant="gold">
                        <a href="tel:+917607931887">
                          <Phone className="h-4 w-4" />
                          Get This Service
                        </a>
                      </Button>
                      <Button asChild variant="outline">
                        <Link to="/contact">
                          Request Callback
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Need Help Choosing the Right Service?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us for a free consultation. Our experts will guide you through the 
            documentation process and help you choose the right services for your needs.
          </p>
          <Button asChild variant="gold" size="xl">
            <Link to="/contact">
              Contact Us Now
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
