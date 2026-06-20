import { useState } from "react";
import { Link } from "wouter";
import { Clock, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useListServices } from "@workspace/api-client-react";

export default function ServicesPage() {
  const { data: services, isLoading } = useListServices();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(services?.map((s) => s.category) ?? []))];
  const filtered = selectedCategory === "all" ? (services ?? []) : (services ?? []).filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Our Services</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">Comprehensive Healthcare Services</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">From routine wellness checks to advanced specialist care — all under one trusted practice.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`filter-category-${cat}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service) => (
              <Card key={service.id} data-testid={`card-service-${service.id}`} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/8 flex items-center justify-center text-3xl">
                    {service.icon}
                  </div>
                  {service.isPremium && (
                    <Badge className="bg-secondary/15 text-secondary border-secondary/20">Premium</Badge>
                  )}
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{service.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {service.duration} minutes
                  </div>
                  <span className="text-xs capitalize text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{service.category}</span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Premium Package */}
      <section className="bg-primary/5 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30 bg-white">Premium Package</Badge>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Try Our Premium Package — Free</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Experience our full suite of premium healthcare services with no commitment. Includes comprehensive wellness exam, personalized health plan, and specialist consultations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto text-left">
            {["Comprehensive annual exam", "Personalized health plan", "Specialist consultation", "Lab work & screening", "Nutritional assessment", "Follow-up care"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                {item}
              </div>
            ))}
          </div>
          <Link href="/book-appointment">
            <Button data-testid="button-book-premium" size="lg" className="bg-primary hover:bg-primary/90">
              Book Your Free Trial <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
