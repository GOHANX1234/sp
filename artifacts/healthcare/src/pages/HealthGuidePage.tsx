import { useState } from "react";
import { ChevronDown, ChevronUp, Heart, Apple, Activity, Brain, ClipboardCheck, Moon, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useListHealthGuides } from "@workspace/api-client-react";

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6" />,
  Apple: <Apple className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  ClipboardCheck: <ClipboardCheck className="w-6 h-6" />,
  Moon: <Moon className="w-6 h-6" />,
};

export default function HealthGuidePage() {
  const { data: guides, isLoading } = useListHealthGuides();
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Personal Guide</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">Your Personal Health Guide</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">
            Science-backed guidance curated by our physicians to help you thrive after 40. From heart health to sleep, we cover everything that matters.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
          </div>
        ) : (
          <div className="space-y-4">
            {(guides ?? []).map((guide) => (
              <Card
                key={guide.id}
                data-testid={`card-guide-${guide.id}`}
                className={`overflow-hidden transition-shadow ${expanded === guide.id ? "shadow-md" : "hover:shadow-sm"}`}
              >
                <button
                  className="w-full p-6 flex items-center gap-4 text-left"
                  onClick={() => setExpanded(expanded === guide.id ? null : guide.id)}
                  data-testid={`button-expand-guide-${guide.id}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    expanded === guide.id ? "bg-primary text-primary-foreground" : "bg-primary/8 text-primary"
                  }`}>
                    {iconMap[guide.icon] ?? <Heart className="w-6 h-6" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg text-foreground">{guide.title}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">{guide.description}</p>
                  </div>
                  <div className="shrink-0 text-muted-foreground">
                    {expanded === guide.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {expanded === guide.id && (
                  <div className="px-6 pb-6 border-t border-border pt-5">
                    <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{guide.description}</p>
                    <ul className="space-y-3">
                      {guide.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-3" data-testid={`tip-guide-${guide.id}-${i}`}>
                          <CheckCircle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground/80">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>

      <div className="bg-primary/5 py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-4">
            Want a Personalized Health Plan?
          </h2>
          <p className="text-muted-foreground mb-6">Our physicians can create a tailored health plan based on your medical history, lifestyle, and goals.</p>
          <a href="/book-appointment" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Schedule a Consultation
          </a>
        </div>
      </div>
    </div>
  );
}
