import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin } from "lucide-react";
import deliveryPerson from "@/assets/delivery-person.jpg";

const QuoteForm = () => {
  return (
    <section className="py-24 bg-[hsl(var(--navy))] text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="absolute top-0 left-0 text-primary/20 font-bold text-[120px] leading-none -z-10">
              REQUEST A QUOTE
            </div>
            <div className="relative z-10 mt-16">
              <img 
                src={deliveryPerson}
                alt="Delivery Professional"
                className="rounded-2xl w-full max-w-md mx-auto"
              />
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Request Quote Form
            </h2>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input 
                    placeholder="Your Name" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <Input 
                    type="email" 
                    placeholder="your@email.com" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <Input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Service Type</label>
                  <Select>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="road">Road Freight</SelectItem>
                      <SelectItem value="ocean">Ocean Freight</SelectItem>
                      <SelectItem value="air">Air Freight</SelectItem>
                      <SelectItem value="warehouse">Warehousing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea 
                  placeholder="Tell us about your shipping needs..."
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-32"
                />
              </div>

              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                Request a Quote
              </Button>
            </form>

            {/* Contact Info */}
            <div className="mt-12 bg-primary p-8 rounded-lg">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6" />
                  <div>
                    <div className="text-sm opacity-90">Call Anytime</div>
                    <div className="font-semibold">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6" />
                  <div>
                    <div className="text-sm opacity-90">Send Email</div>
                    <div className="font-semibold">info@transport.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6" />
                  <div>
                    <div className="text-sm opacity-90">Visit Office</div>
                    <div className="font-semibold">123 Logistics Ave</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteForm;
