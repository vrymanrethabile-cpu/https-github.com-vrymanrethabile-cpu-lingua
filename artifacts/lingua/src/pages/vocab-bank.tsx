import { useState } from "react";
import { useGetDashboard, useListVocab } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, Volume2, Book, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";

export default function VocabBank() {
  const { data: dashboard, isLoading: isDashLoading } = useGetDashboard();
  const languageId = dashboard?.currentLanguage?.id;

  const { data: vocab, isLoading: isVocabLoading } = useListVocab({ languageId }, {
    query: { enabled: !!languageId }
  });

  const [searchQuery, setSearchQuery] = useState("");

  const filteredVocab = vocab?.filter(card => 
    card.word.toLowerCase().includes(searchQuery.toLowerCase()) || 
    card.translation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isDashLoading || isVocabLoading) {
    return (
      <Layout>
        <div className="space-y-8">
          <Skeleton className="h-12 w-64" />
          <Skeleton className="h-12 w-full max-w-md" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-32 w-full" />)}
          </div>
        </div>
      </Layout>
    );
  }

  if (!languageId) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-serif mb-4">No language selected</h2>
          <Button asChild>
            <Link href="/">Select a Language</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
              Vocabulary Bank
            </h1>
            <p className="text-muted-foreground">
              You've learned <strong className="text-foreground">{vocab?.length || 0}</strong> words in {dashboard?.currentLanguage?.name}.
            </p>
          </div>

          {dashboard?.vocabDueCount > 0 && (
            <Button asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-sm">
              <Link href="/vocab/review">
                Review {dashboard.vocabDueCount} Words <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          )}
        </header>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            className="pl-10 h-12 rounded-xl bg-card border-border"
            placeholder="Search your words..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {filteredVocab?.length === 0 ? (
          <div className="text-center py-20 bg-muted/20 rounded-3xl border border-dashed">
            <Book size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-xl font-serif mb-2">No words found</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              {searchQuery ? "Try a different search term." : "Keep learning lessons to add words to your bank."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredVocab?.map((card) => (
              <Card key={card.id} className="hover:border-primary/30 transition-colors">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-serif text-foreground mb-1">{card.word}</h3>
                      {card.pronunciation && (
                        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <Volume2 size={14} /> /{card.pronunciation}/
                        </p>
                      )}
                    </div>
                    {/* Mastery Level indicator - small dots */}
                    <div className="flex gap-1" title={`Mastery Level: ${card.reviewLevel}`}>
                      {[1, 2, 3, 4, 5].map(level => (
                        <div 
                          key={level} 
                          className={`w-2 h-2 rounded-full ${level <= card.reviewLevel ? 'bg-primary' : 'bg-muted'}`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-lg font-medium text-primary mb-4">
                    {card.translation}
                  </div>

                  <div className="text-sm bg-muted/40 p-3 rounded-lg text-muted-foreground italic">
                    "{card.exampleSentence}"
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
