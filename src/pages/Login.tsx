import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Package, ArrowRight } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Brand Story with Animation */}
      <div className="hidden lg:flex bg-[hsl(var(--dark-bg))] text-white p-12 flex-col justify-center items-center relative overflow-hidden">
        <div className="max-w-md z-10">
          <h1 className="text-5xl font-bold mb-6">The Journey Begins Here</h1>
          <p className="text-xl mb-8 text-white/80">
            Your reliable logistics partner, delivering excellence with every shipment.
          </p>
          
          {/* Statistics */}
          <div className="grid grid-cols-2 gap-6 mb-12">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">5000+</p>
              <p className="text-sm text-white/70">Satisfied Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">500+</p>
              <p className="text-sm text-white/70">Global Shipments Daily</p>
            </div>
          </div>
        </div>

        {/* Delivery Route Animation */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <svg className="w-full h-full" viewBox="0 0 800 600">
            {/* Dotted Path */}
            <motion.path
              d="M 100 300 Q 250 150, 400 300 T 700 300"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              strokeDasharray="10,10"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        {/* Animated Truck */}
        <motion.div
          className="absolute left-10 top-1/2"
          initial={{ x: 0, y: -50 }}
          animate={{ 
            x: isLoading ? 650 : 0,
            y: -50
          }}
          transition={{ 
            duration: 2, 
            ease: "easeInOut"
          }}
        >
          <svg width="80" height="60" viewBox="0 0 120 80" fill="none" className="drop-shadow-2xl">
            <rect x="20" y="20" width="60" height="35" fill="hsl(var(--primary))" rx="2" />
            <rect x="80" y="30" width="30" height="25" fill="hsl(var(--primary))" rx="2" />
            <path d="M 80 30 L 95 30 L 90 20 L 80 20 Z" fill="hsl(var(--primary))" />
            <rect x="85" y="22" width="8" height="6" fill="#87CEEB" rx="1" />
            <rect x="85" y="33" width="8" height="8" fill="#87CEEB" rx="1" />
            <rect x="97" y="33" width="10" height="8" fill="#87CEEB" rx="1" />
            <circle cx="35" cy="58" r="8" fill="#333" />
            <circle cx="35" cy="58" r="5" fill="#666" />
            <circle cx="95" cy="58" r="8" fill="#333" />
            <circle cx="95" cy="58" r="5" fill="#666" />
            <rect x="25" y="25" width="50" height="5" fill="white" opacity="0.3" />
            <circle cx="108" cy="45" r="2" fill="#FFD700" />
          </svg>
        </motion.div>

        {/* Delivered Package Animation */}
        {isLoading && (
          <motion.div
            className="absolute right-20 top-1/2"
            initial={{ opacity: 0, scale: 0, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: -50 }}
            transition={{ delay: 1.8, duration: 0.3 }}
          >
            <Package className="w-16 h-16 text-primary" />
            <motion.div
              className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.3 }}
            >
              Delivered!
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Right Side - Login Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <Card className="w-full max-w-md p-8 shadow-2xl">
          <div className="mb-8">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary mb-2">
              <Package className="w-8 h-8" />
              TransportLogistic
            </Link>
            <h2 className="text-3xl font-bold mt-6 mb-2">Welcome Back</h2>
            <p className="text-muted-foreground">
              Sign in to track your shipments and manage logistics
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-base font-semibold">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 text-base"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-base font-semibold">
                  Password
                </Label>
                <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 text-base"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                "Signing In..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Log In <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary font-semibold hover:underline">
                Sign up now
              </Link>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
            By signing in, you agree to our{" "}
            <Link to="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
