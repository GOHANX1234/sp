import { useState } from "react";
import { Link } from "wouter";
import { Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useListArticles } from "@workspace/api-client-react";
import { LazyImage } from "@/components/LazyImage";

export default function ArticlesPage() {
  const { data: articles, isLoading } = useListArticles();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(articles?.map((a) => a.category) ?? []))];
  const filtered = selectedCategory === "all" ? (articles ?? []) : (articles ?? []).filter((a) => a.category === selectedCategory);

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Health Education</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">Health Tips & Insights</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">Evidence-based articles written by our physicians to help you live a longer, healthier life.</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No articles found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((article) => (
              <Link key={article.id} href={`/articles/${article.id}`} data-testid={`card-article-${article.id}`}>
                <Card className="overflow-hidden group hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="aspect-video overflow-hidden">
                    <LazyImage
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallback="https://placehold.co/600x400/1a3a5c/ffffff?text=Health+Article"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs capitalize">{article.category}</Badge>
                      {article.featured && <Badge className="text-xs bg-secondary/15 text-secondary border-secondary/20">Featured</Badge>}
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2 flex-1">{article.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{article.summary}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {article.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readingMinutes} min read
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
