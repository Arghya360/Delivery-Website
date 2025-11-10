import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, User, Search, ArrowRight, Tag } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Supply Chain", "Innovation", "Sustainability", "Technology", "International"];

  const posts = [
    {
      title: "Understanding International Trade Documentation: A Complete Guide",
      author: "Sarah Johnson",
      date: "November 1, 2025",
      category: "Supply Chain",
      readTime: "10 min read",
      excerpt: "Navigating international trade documentation can be complex, but understanding the essential documents is crucial for smooth transactions. In this comprehensive guide, we break down the most important documents including commercial invoices, bills of lading, certificates of origin, and more.",
      image: "/placeholder.svg",
      tags: ["Documentation", "Trade", "Compliance"]
    },
    {
      title: "Top 5 Emerging Markets for Export Opportunities in 2025",
      author: "Michael Chen",
      date: "October 28, 2025",
      category: "Innovation",
      readTime: "9 min read",
      excerpt: "The global trade landscape is constantly evolving. We analyze the top five emerging markets offering significant export opportunities this year. From Southeast Asia's growing middle class to Africa's infrastructure development, discover where your business should be looking for growth.",
      image: "/placeholder.svg",
      tags: ["Markets", "Export", "Growth"]
    },
    {
      title: "How to Choose the Right Freight Forwarder for Your Business",
      author: "Emma Williams",
      date: "October 25, 2025",
      category: "Sustainability",
      readTime: "8 min read",
      excerpt: "Selecting the right freight forwarding partner can make or break your international trade operations. This article provides a practical checklist covering experience, network coverage, technology capabilities, pricing transparency, and customer service.",
      image: "/placeholder.svg",
      tags: ["Freight", "Partnership", "Guide"]
    },
    {
      title: "Import Duty Calculator: Understanding Tariffs and Taxes",
      author: "David Martinez",
      date: "October 20, 2025",
      category: "Supply Chain",
      readTime: "7 min read",
      excerpt: "Import duties and taxes can significantly impact your bottom line. Learn how to calculate import duties, understand tariff classifications (HS codes), and explore ways to legally minimize your tax burden. We provide real-world examples and useful tools.",
      image: "/placeholder.svg",
      tags: ["Customs", "Duties", "Tariffs"]
    },
    {
      title: "Incoterms 2024: What Every Trader Should Know",
      author: "Lisa Anderson",
      date: "October 15, 2025",
      category: "Technology",
      readTime: "11 min read",
      excerpt: "Incoterms define the responsibilities of buyers and sellers in international transactions. This guide explains the most commonly used terms like FOB, CIF, EXW, and DDP in plain language. Understand who pays for what and who bears the risk at each stage.",
      image: "/placeholder.svg",
      tags: ["Incoterms", "Trade Terms", "Guide"]
    },
    {
      title: "Supply Chain Resilience: Lessons from Recent Global Disruptions",
      author: "James Wilson",
      date: "October 10, 2025",
      category: "International",
      readTime: "9 min read",
      excerpt: "Recent global events have highlighted the importance of supply chain resilience. We discuss strategies for building a more robust supply chain including supplier diversification, inventory management, alternative logistics routes, and risk assessment frameworks.",
      image: "/placeholder.svg",
      tags: ["Resilience", "Strategy", "Risk"]
    },
    {
      title: "Export Financing Options: A Guide for Small and Medium Businesses",
      author: "Rachel Kim",
      date: "October 5, 2025",
      category: "Technology",
      readTime: "8 min read",
      excerpt: "Cash flow is often the biggest challenge for SMEs in international trade. Explore various export financing options including letters of credit, export credit insurance, factoring, and government-backed loan programs. We compare pros, cons, and eligibility requirements.",
      image: "/placeholder.svg",
      tags: ["Finance", "SME", "Export"]
    },
    {
      title: "Sustainable Trade Practices: Going Green in Import-Export",
      author: "Thomas Brown",
      date: "September 30, 2025",
      category: "Supply Chain",
      readTime: "10 min read",
      excerpt: "Sustainability is no longer optional in international trade. Learn about eco-friendly packaging alternatives, carbon-neutral shipping options, ethical sourcing practices, and green certifications that can differentiate your business.",
      image: "/placeholder.svg",
      tags: ["Sustainability", "Green", "Ethics"]
    },
    {
      title: "Navigating Trade Regulations in 2025",
      author: "Sofia Garcia",
      date: "September 25, 2025",
      category: "Sustainability",
      readTime: "7 min read",
      excerpt: "Stay compliant with the latest international trade regulations. This comprehensive guide covers recent regulatory changes, compliance requirements, and best practices for navigating the complex landscape of global trade.",
      image: "/placeholder.svg",
      tags: ["Regulations", "Compliance", "Legal"]
    }
  ];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-[hsl(var(--dark-bg))] text-white py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold mb-6 animate-fade-in">Logistics Insights & News</h1>
            <p className="text-xl max-w-3xl mb-8 animate-fade-in">
              Stay informed with the latest trends, tips, and insights from the logistics industry.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl relative animate-fade-in">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles, topics, or tags..."
                className="pl-12 py-6 text-lg bg-white text-foreground"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-6 bg-muted/50 sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold mr-2">Categories:</span>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className="hover-scale"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <Card className="overflow-hidden hover-scale">
              <div className="grid md:grid-cols-2">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="text-8xl">📦</div>
                </div>
                <div className="p-8">
                  <Badge className="mb-4">Featured Post</Badge>
                  <h2 className="text-3xl font-bold my-4">{posts[0].title}</h2>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {posts[0].author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {posts[0].date}
                    </span>
                    <span>{posts[0].readTime}</span>
                  </div>
                  <p className="mb-6">{posts[0].excerpt}</p>
                  <div className="flex gap-2 mb-6">
                    {posts[0].tags.map((tag, i) => (
                      <Badge key={i} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 group">
                    Read More 
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12">Latest Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.slice(1).map((post, index) => (
                <Card key={index} className="overflow-hidden hover-scale hover:shadow-xl transition-all animate-fade-in group" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <div className="text-5xl group-hover:scale-110 transition-transform">
                      {post.category === "Technology" ? "🤖" : 
                       post.category === "Sustainability" ? "🌱" :
                       post.category === "International" ? "🌍" :
                       post.category === "Innovation" ? "💡" : "📊"}
                    </div>
                  </div>
                  <div className="p-6">
                    <Badge className="mb-3">{post.category}</Badge>
                    <h3 className="text-xl font-bold my-3 group-hover:text-primary transition-colors">{post.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <p className="text-sm mb-4 text-muted-foreground line-clamp-3">{post.excerpt}</p>
                    <div className="flex gap-2 mb-4 flex-wrap">
                      {post.tags.map((tag, i) => (
                        <Badge key={i} variant="outline" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="group/btn">
                      Read More
                      <ArrowRight className="ml-2 w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground mb-4">No articles found matching your criteria.</p>
                <Button variant="outline" onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6 animate-fade-in">Subscribe to Our Newsletter</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto animate-fade-in">
              Get the latest logistics insights, industry news, and expert tips delivered directly to your inbox every week.
            </p>
            <div className="flex gap-4 max-w-md mx-auto animate-fade-in">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-6 text-lg text-foreground"
              />
              <Button className="bg-white text-primary hover:bg-white/90 font-semibold px-8 hover-scale">
                Subscribe
              </Button>
            </div>
            <p className="text-sm mt-4 text-white/70">Join 10,000+ logistics professionals already subscribed</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
