import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What areas do you provide services in?",
    answer: "We provide comprehensive logistics services nationwide and internationally. Our network covers major cities and remote areas, ensuring your shipments reach their destination efficiently."
  },
  {
    question: "How can I get started with Transport Logistics?",
    answer: "Getting started is easy! Simply request a quote through our form, and our team will contact you within 24 hours to discuss your specific needs and provide a customized solution."
  },
  {
    question: "Can I track my shipment after it is been booked?",
    answer: "Yes! We provide real-time tracking for all shipments. You'll receive a tracking number and can monitor your shipment's progress 24/7 through our online portal or mobile app."
  },
  {
    question: "Can I track the shipment in real-time?",
    answer: "Absolutely. Our advanced tracking system provides live updates on your shipment's location, estimated delivery time, and any status changes throughout the journey."
  },
  {
    question: "What is your delivery policy?",
    answer: "We offer flexible delivery options including standard, express, and same-day services. All deliveries come with insurance coverage and require signature confirmation for security."
  }
];

const FAQ = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-muted/50 to-muted/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - FAQ Text */}
          <div>
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">FAQ's</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white rounded-xl px-6 border-none shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6 hover:text-primary transition-colors">
                    <span className="font-semibold text-base">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1000" 
                alt="Delivery Truck"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full -z-10 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
