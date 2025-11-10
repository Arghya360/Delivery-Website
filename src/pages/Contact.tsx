import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import { MapPin, Phone, Mail, Clock, MessageSquare, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Contact = () => {
  const faqs = [
    {
      question: "What documents do I need to start exporting/importing?",
      answer: "The documentation varies by product and destination country, but typically includes commercial invoice, packing list, certificate of origin, and bill of lading. We'll guide you through the specific requirements for your transaction."
    },
    {
      question: "How long does the shipping process take?",
      answer: "Shipping times depend on the transportation mode and distance. Sea freight typically takes 15-45 days, air freight 3-7 days. We provide accurate timelines for your specific route."
    },
    {
      question: "Do you handle customs clearance?",
      answer: "Yes, we manage all customs procedures including documentation, duty payment, and clearance to ensure smooth processing without delays."
    },
    {
      question: "What are your payment terms?",
      answer: "We offer flexible payment terms depending on the service and transaction size. Common options include advance payment, letter of credit, and payment upon delivery."
    },
    {
      question: "Can you help me find suppliers/buyers?",
      answer: "Absolutely! We have an extensive global network and can connect you with verified suppliers or buyers in your target market."
    },
    {
      question: "How do you ensure product quality?",
      answer: "We conduct thorough quality inspections before shipment to ensure products meet your specifications and international standards. Our team performs regular checks throughout the supply chain."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-[hsl(var(--dark-bg))] text-white py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold mb-6 animate-fade-in">Get In Touch With Us</h1>
            <p className="text-xl max-w-3xl animate-fade-in">
              Ready to expand your business globally? We're here to help you navigate the world of international trade. Reach out to us for a consultation, quote, or any questions about our services.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <Card className="p-6 text-center hover-scale">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2 text-lg">Head Office</h3>
                <p className="text-sm text-muted-foreground">
                  TransportLogistic<br />
                  123 Logistics Ave<br />
                  Transport City, TC 12345<br />
                  United States
                </p>
              </Card>
              <Card className="p-6 text-center hover-scale">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2 text-lg">Phone Support</h3>
                <p className="text-sm text-muted-foreground">
                  Main: +1 (555) 123-4567<br />
                  Support: +1 (555) 123-4568<br />
                  Toll-Free: 1-800-LOGISTICS
                </p>
              </Card>
              <Card className="p-6 text-center hover-scale">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2 text-lg">Email Us</h3>
                <p className="text-sm text-muted-foreground">
                  General: info@transport.com<br />
                  Sales: sales@transport.com<br />
                  Support: support@transport.com
                </p>
              </Card>
              <Card className="p-6 text-center hover-scale">
                <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2 text-lg">Business Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Quote Form */}
        <QuoteForm />

        {/* Regional Offices */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-center animate-fade-in">Our Regional Offices</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3">North America</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>USA Headquarters</strong><br />Los Angeles, CA</p>
                  <p><strong>Canada Office</strong><br />Toronto, ON</p>
                  <p><strong>Mexico Office</strong><br />Mexico City</p>
                </div>
              </Card>
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3">Europe</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>UK Office</strong><br />London</p>
                  <p><strong>Germany Office</strong><br />Frankfurt</p>
                  <p><strong>France Office</strong><br />Paris</p>
                </div>
              </Card>
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3">Asia Pacific</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>Singapore Office</strong><br />Singapore Hub</p>
                  <p><strong>Japan Office</strong><br />Tokyo</p>
                  <p><strong>Australia Office</strong><br />Sydney</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <HelpCircle className="w-16 h-16 text-primary mx-auto mb-4" />
              <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Quick answers to common questions. Can't find what you're looking for? Contact our support team.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left text-lg font-semibold">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-8 text-center animate-fade-in">Find Us</h2>
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex flex-col items-center justify-center p-8 text-center">
              <MapPin className="w-16 h-16 text-primary mb-4" />
              <p className="text-xl font-semibold mb-2">Interactive Map Coming Soon</p>
              <p className="text-muted-foreground max-w-md">
                We're working on integrating an interactive map to help you locate our offices and distribution centers worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Live Chat CTA */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <MessageSquare className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl font-bold mb-6">Need Immediate Assistance?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Our customer support team is available 24/7 to answer your questions and help with urgent shipments.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="tel:+15551234567">
                <Card className="p-6 hover-scale bg-white text-foreground cursor-pointer">
                  <Phone className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Call Now</p>
                  <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                </Card>
              </a>
              <a href="mailto:support@transportlogistic.com">
                <Card className="p-6 hover-scale bg-white text-foreground cursor-pointer">
                  <Mail className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Email Us</p>
                  <p className="text-sm text-muted-foreground">Quick response guaranteed</p>
                </Card>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
