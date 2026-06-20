import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, User, Calendar, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetArticle, useListArticles } from "@workspace/api-client-react";
import { LazyImage } from "@/components/LazyImage";
import { getGetArticleQueryKey } from "@workspace/api-client-react";

export default function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const articleId = parseInt(id ?? "0", 10);
  const { data: article, isLoading, isError } = useGetArticle(articleId, {
    query: { enabled: !!articleId, queryKey: getGetArticleQueryKey(articleId) },
  });
  const { data: allArticles } = useListArticles();
  const related = allArticles?.filter((a) => a.id !== articleId && a.category === article?.category).slice(0, 3) ?? [];

  if (isLoading) {
    return (
      <div className="pt-16 lg:pt-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Skeleton className="h-8 w-32 mb-8" />
        <Skeleton className="h-12 w-full mb-4" />
        <Skeleton className="h-6 w-2/3 mb-8" />
        <Skeleton className="aspect-video w-full rounded-xl mb-8" />
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-4 w-full" />)}
        </div>
      </div>
    );
  }

  if (isError || !article) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Article Not Found</h2>
          <p className="text-muted-foreground mb-6">This article may have been removed or the link is incorrect.</p>
          <Link href="/articles"><Button>Browse All Articles</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/articles" data-testid="link-back-articles" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Articles
        </Link>

        <div className="mb-6">
          <Badge variant="secondary" className="mb-4 capitalize">{article.category}</Badge>
          <h1 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4 leading-tight">{article.title}</h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">{article.summary}</p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground pb-6 border-b border-border">
            <div className="flex items-center gap-1.5"><User className="w-4 h-4" />{article.author}</div>
            <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
            <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{article.readingMinutes} min read</div>
          </div>
        </div>

        <div className="aspect-video overflow-hidden rounded-xl mb-8">
          <LazyImage
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
            fallback="https://placehold.co/800x450/1a3a5c/ffffff?text=Health+Article"
          />
        </div>

        <div className="prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-foreground prose-p:text-foreground/80 prose-p:leading-relaxed">
          {article.content.split("\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {article.tags && article.tags.length > 0 && (
          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-4 h-4 text-muted-foreground" />
              {article.tags.map((tag) => (
                <span key={tag} className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full capitalize">{tag}</span>
              ))}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-14">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <Link key={a.id} href={`/articles/${a.id}`} data-testid={`card-related-article-${a.id}`} className="group block">
                  <div className="aspect-video overflow-hidden rounded-lg mb-3">
                    <LazyImage
                      src={a.imageUrl}
                      alt={a.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallback="https://placehold.co/400x225/1a3a5c/ffffff?text=Article"
                    />
                  </div>
                  <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">{a.title}</h4>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
