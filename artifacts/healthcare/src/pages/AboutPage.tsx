import { Link } from "wouter";
import { Shield, Award, Heart, Users, CheckCircle, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetStatsOverview } from "@workspace/api-client-react";

const values = [
  { icon: <Shield className="w-6 h-6" />, title: "Trust & Transparency", desc: "We believe every patient deserves complete honesty about their health. No jargon, no hidden information — just clear, compassionate communication." },
  { icon: <Heart className="w-6 h-6" />, title: "Whole-Person Care", desc: "We treat you as a complete person — physical, mental, and emotional wellbeing are all part of your health picture." },
  { icon: <Award className="w-6 h-6" />, title: "Clinical Excellence", desc: "Our physicians are board-certified specialists who follow the latest evidence-based guidelines and continuously update their knowledge." },
  { icon: <Users className="w-6 h-6" />, title: "Continuity of Care", desc: "We build lasting relationships with our patients. Your doctor knows your history, your family, and your goals — not just your chart." },
];

const accreditations = [
  "Joint Commission Accredited",
  "NCQA Recognized Practice",
  "American Board of Internal Medicine",
  "American College of Physicians Member",
  "HIPAA Compliant & Certified",
  "Medicare & Medicaid Certified",
];

export default function AboutPage() {
  const { data: stats, isLoading: statsLoading } = useGetStatsOverview();

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">About Us</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">About HealthCare Plus</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">A quarter century of compassionate, expert medical care for adults who deserve nothing less than the best.</p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-4 text-primary border-primary/30 bg-primary/5">Our Mission</Badge>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-6">Healthcare the Way It Should Be</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                HealthCare Plus was founded in 1999 with a simple but profound mission: to provide the kind of healthcare that large hospital systems had forgotten how to deliver — personal, thorough, and genuinely caring.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We specialize in adults 40 and older, because we believe this stage of life deserves dedicated expertise. Our physicians understand the unique health challenges, transitions, and opportunities that come with midlife and beyond.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we serve over 12,000 patients across our New York clinic, with plans to expand so that premium healthcare is accessible to more Americans who need it.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {statsLoading
                ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)
                : [
                    { value: `${((stats?.totalPatients ?? 0) / 1000).toFixed(0)}k+`, label: "Patients Served" },
                    { value: `${stats?.totalDoctors ?? 0}+`, label: "Specialist Doctors" },
                    { value: `${stats?.yearsOfExperience ?? 0}`, label: "Years in Practice" },
                    { value: `${stats?.satisfactionRate ?? 0}%`, label: "Patient Satisfaction" },
                  ].map((stat) => (
                    <Card key={stat.label} className="p-6 text-center" data-testid={`stat-about-${stat.label}`}>
                      <div className="font-serif text-3xl font-semibold text-primary mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </Card>
                  ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-white">Our Values</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="p-6 bg-white">
                <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center text-primary mb-4">{v.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">Credentials</Badge>
            <h2 className="font-serif text-3xl font-semibold text-foreground mb-4">Accreditations & Certifications</h2>
            <p className="text-muted-foreground">Our commitment to quality is validated by the most respected medical organizations in the United States.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {accreditations.map((acc) => (
              <div key={acc} className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 border border-border">
                <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-sm font-medium text-foreground">{acc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-semibold text-white mb-4">Ready to Join Our Family of Patients?</h2>
          <p className="text-primary-foreground/80 mb-8">Experience healthcare that puts you first. Book your appointment today.</p>
          <Link href="/book-appointment">
            <Button data-testid="button-about-cta" size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
              Book Your First Visit <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
