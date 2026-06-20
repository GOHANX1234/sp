import { Link } from "wouter";
import { ArrowRight, Star, CheckCircle, Calendar, Shield, Award, Users, TrendingUp, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useHomeData } from "@/hooks/useHomeData";
import { LazyImage } from "@/components/LazyImage";

export default function HomePage() {
  const { data, isLoading } = useHomeData();

  const stats = data?.stats;
  const articles = data?.featuredArticles ?? [];
  const services = data?.services ?? [];
  const doctors = data?.doctors ?? [];
  const testimonials = data?.testimonials ?? [];

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px"}} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-white/15 text-primary-foreground border-white/20 hover:bg-white/20">
              Premium Healthcare for Adults 40+
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
              Your Health Is Our <span className="text-secondary">Highest</span> Priority
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-10 max-w-2xl">
              Comprehensive, personalized healthcare designed specifically for adults over 40. Experience premium medical care that treats you as a whole person — not just a patient.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/book-appointment">
                <Button data-testid="button-hero-book" size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                  Book Your Appointment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/health-guide">
                <Button data-testid="button-hero-guide" size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
                  Free Health Guide
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              {[
                { icon: <Shield className="w-4 h-4" />, text: "Insurance Accepted" },
                { icon: <CheckCircle className="w-4 h-4" />, text: "Board-Certified Specialists" },
                { icon: <Calendar className="w-4 h-4" />, text: "Same-Week Appointments" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                  {item.icon}
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading && !stats ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="text-center space-y-2">
                  <Skeleton className="h-10 w-24 mx-auto" />
                  <Skeleton className="h-4 w-32 mx-auto" />
                </div>
              ))
            ) : (
              [
                { value: `${(((stats?.totalPatients ?? 0)) / 1000).toFixed(0)}k+`, label: "Patients Served", icon: <Users className="w-5 h-5" /> },
                { value: `${stats?.totalDoctors ?? 0}+`, label: "Specialist Doctors", icon: <Award className="w-5 h-5" /> },
                { value: `${stats?.yearsOfExperience ?? 0}+`, label: "Years of Excellence", icon: <TrendingUp className="w-5 h-5" /> },
                { value: `${stats?.satisfactionRate ?? 0}%`, label: "Patient Satisfaction", icon: <Star className="w-5 h-5" /> },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex justify-center mb-2 text-secondary">{stat.icon}</div>
                  <div className="font-serif text-4xl font-semibold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">Our Services</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Comprehensive Care for Every Need</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">From preventive screenings to specialized treatment — everything under one trusted roof.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading && services.length === 0
              ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)
              : services.map((service) => (
                  <Card key={service.id} className="p-6 hover:shadow-md transition-shadow group">
                    <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-4 group-hover:bg-primary/12 transition-colors">
                      <span className="text-2xl">{service.icon}</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{service.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{service.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="bg-muted px-2 py-0.5 rounded-full">{service.duration} min</span>
                      {service.isPremium && <span className="bg-secondary/15 text-secondary px-2 py-0.5 rounded-full font-medium">Premium</span>}
                    </div>
                  </Card>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                View All Services <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">Our Team</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Meet Our Specialists</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Board-certified physicians with decades of experience in adult medicine.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {isLoading && doctors.length === 0
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)
              : doctors.map((doctor) => (
                  <Card key={doctor.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3] overflow-hidden">
                      <LazyImage
                        src={doctor.imageUrl}
                        alt={doctor.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        fallback={`https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=1a3a5c&color=fff&size=400`}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-lg text-foreground">{doctor.name}</h3>
                      <p className="text-secondary text-sm font-medium mb-2">{doctor.specialty}</p>
                      <div className="flex items-center gap-1 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < Math.round(doctor.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">{doctor.rating.toFixed(1)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{doctor.yearsExperience} years experience</p>
                    </div>
                  </Card>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/doctors">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                View All Doctors <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">Health Education</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Latest Health Insights</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Evidence-based health tips and medical insights from our team of specialists.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {isLoading && articles.length === 0
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)
              : articles.map((article) => (
                  <Link key={article.id} href={`/articles/${article.id}`}>
                    <Card className="overflow-hidden group hover:shadow-lg transition-shadow h-full">
                      <div className="aspect-video overflow-hidden">
                        <LazyImage
                          src={article.imageUrl}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          fallback="https://placehold.co/600x400/1a3a5c/ffffff?text=Health+Article"
                        />
                      </div>
                      <div className="p-5">
                        <Badge variant="secondary" className="mb-3 text-xs">{article.category}</Badge>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">{article.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{article.summary}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{article.author}</span>
                          <span>{article.readingMinutes} min read</span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/articles">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                View All Articles <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-white">Patient Stories</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">What Our Patients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {isLoading && testimonials.length === 0
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)
              : testimonials.map((t) => (
                  <Card key={t.id} className="p-6 bg-white">
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.round(t.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                      ))}
                    </div>
                    <p className="text-foreground/80 text-sm leading-relaxed mb-5 italic">"{t.comment}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                        {t.patientName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{t.patientName}, {t.age}</div>
                        <div className="text-xs text-muted-foreground">{t.condition}</div>
                      </div>
                    </div>
                  </Card>
                ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join thousands of patients who trust HealthCare Plus for their comprehensive medical care.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/book-appointment">
              <Button size="lg" className="bg-white text-secondary hover:bg-white/90 font-semibold">
                Book Your Free Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/health-guide">
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
                Explore Health Guide
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
