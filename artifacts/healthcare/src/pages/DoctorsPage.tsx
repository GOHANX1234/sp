import { useState } from "react";
import { Link } from "wouter";
import { Star, Award, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useListDoctors } from "@workspace/api-client-react";
import { LazyImage } from "@/components/LazyImage";

export default function DoctorsPage() {
  const { data: doctors, isLoading } = useListDoctors();
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");

  const specialties = ["all", ...Array.from(new Set(doctors?.map((d) => d.specialty) ?? []))];
  const filtered = selectedSpecialty === "all" ? (doctors ?? []) : (doctors ?? []).filter((d) => d.specialty === selectedSpecialty);

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Our Team</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">Our Medical Specialists</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">Board-certified physicians with expertise in adult medicine and a commitment to personalized care.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          {specialties.map((spec) => (
            <button
              key={spec}
              data-testid={`filter-specialty-${spec}`}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedSpecialty === spec
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {spec === "all" ? "All Specialties" : spec}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-96 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((doctor) => (
              <Card key={doctor.id} data-testid={`card-doctor-${doctor.id}`} className="overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <LazyImage
                    src={doctor.imageUrl}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    fallback={`https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=1a3a5c&color=fff&size=400`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-xl text-foreground mb-1">{doctor.name}</h3>
                  <p className="text-secondary font-medium text-sm mb-3">{doctor.specialty}</p>
                  <div className="flex items-center gap-1.5 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.round(doctor.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                    ))}
                    <span className="text-sm text-muted-foreground ml-1">{doctor.rating.toFixed(1)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{doctor.bio}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />
                      {doctor.yearsExperience} yrs experience
                    </div>
                  </div>
                  {doctor.qualifications.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {doctor.qualifications.slice(0, 2).map((q) => (
                        <span key={q} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{q}</span>
                      ))}
                    </div>
                  )}
                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">Available:</p>
                    <div className="flex flex-wrap gap-1">
                      {doctor.availableDays.map((day) => (
                        <span key={day} className="text-xs bg-primary/8 text-primary px-2 py-0.5 rounded-full">{day}</span>
                      ))}
                    </div>
                  </div>
                  <Link href="/book-appointment" className="mt-4 block">
                    <Button data-testid={`button-book-doctor-${doctor.id}`} className="w-full bg-primary hover:bg-primary/90" size="sm">
                      <Calendar className="w-3.5 h-3.5 mr-1.5" />
                      Book with Dr. {doctor.name.split(" ").pop()}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
