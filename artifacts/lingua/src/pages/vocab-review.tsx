import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useGetDashboard, useGetDueVocab, useReviewVocab, getGetDueVocabQueryKey, getListVocabQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { X, Volume2, CheckCircle2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function VocabReview() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: dashboard, isLoading: isDashLoading } = useGetDashboard();
  const languageId = dashboard?.currentLanguage?.id;

  const { data: dueVocab, isLoading: isVocabLoading } = useGetDueVocab({ languageId }, {
    query: { enabled: !!languageId }
  });

  const reviewVocab = useReviewVocab();

  // Keep track of the session queue manually to avoid UI jumping when cache updates
  const [queue, setQueue] = useState<typeof dueVocab>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [totalStarting, setTotalStarting] = useState(0);

  // Initialize queue once data arrives
  if (dueVocab && queue === null) {
    setQueue(dueVocab);
    setTotalStarting(dueVocab.length);
  }

  const currentCard = queue?.[currentIndex];
  const isComplete = queue !== null && currentIndex >= queue.length;
  const progress = totalStarting > 0 ? (currentIndex / totalStarting) * 100 : 0;

  const handleReview = (result: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentCard) return;

    reviewVocab.mutate({
      vocabId: currentCard.id,
      data: { result }
    }, {
      onSuccess: () => {
        // Optimistically move to next card
        setIsFlipped(false);
        setTimeout(() => {
          setCurrentIndex(prev => prev + 1);
        }, 150); // slight delay for animation

        // Invalidate in background
        queryClient.invalidateQueries({ queryKey: getGetDueVocabQueryKey({ languageId }) });
        queryClient.invalidateQueries({ queryKey: getListVocabQueryKey({ languageId }) });
      }
    });
  };

  if (isDashLoading || isVocabLoading) {
    return (
      <div className="h-screen bg-background flex flex-col p-6">
        <Skeleton className="h-2 w-full mb-8" />
        <div className="flex-1 flex items-center justify-center">
          <Skeleton className="h-96 w-full max-w-md" />
        </div>
      </div>
    );
  }

  if (isComplete || (queue !== null && queue.length === 0)) {
    return (
      <div className="h-screen bg-background flex flex-col p-6 relative">
        <Button variant="ghost" size="icon" className="absolute top-6 left-6" onClick={() => setLocation("/dashboard")}>
          <X size={24} />
        </Button>
        <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mb-8 text-secondary">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4">All caught up!</h1>
          <p className="text-xl text-muted-foreground mb-8">You've completed your vocabulary reviews for now.</p>
          <Button size="lg" className="rounded-full px-12" onClick={() => setLocation("/dashboard")}>
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/dashboard")}>
          <X size={24} className="text-muted-foreground" />
        </Button>
        <div className="flex-1 max-w-xl mx-8 flex items-center gap-4">
          <Progress value={progress} className="h-2 flex-1" />
          <span className="text-sm font-medium text-muted-foreground">{currentIndex} / {totalStarting}</span>
        </div>
        <div className="w-10"></div>
      </header>

      {/* Main Flashcard Area */}
      <main className="flex-1 overflow-hidden flex flex-col items-center justify-center p-6 bg-muted/10">
        
        {currentCard && (
          <div 
            className="relative w-full max-w-lg aspect-[3/4] md:aspect-square cursor-pointer"
            style={{ perspective: "1000px" }}
            onClick={() => !isFlipped && setIsFlipped(true)}
          >
            <div 
              className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] absolute inset-0"
              style={{ 
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateX(180deg)" : "rotateX(0deg)"
              }}
            >
              {/* Front */}
              <Card className="absolute inset-0 backface-hidden border-2 flex items-center justify-center bg-card shadow-xl" style={{ backfaceVisibility: "hidden" }}>
                <CardContent className="text-center p-8">
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-8">What does this mean?</div>
                  <div className="text-5xl md:text-6xl font-bold font-serif mb-8 text-foreground">{currentCard.word}</div>
                  <p className="text-muted-foreground font-medium animate-pulse">Tap to reveal</p>
                </CardContent>
              </Card>

              {/* Back */}
              <Card className="absolute inset-0 backface-hidden border-2 flex flex-col bg-card shadow-xl overflow-y-auto" style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}>
                <CardContent className="flex flex-col flex-1 p-8 text-center justify-center">
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-4">Translation</div>
                  <div className="text-4xl md:text-5xl font-bold font-serif text-primary mb-4">
                    {currentCard.translation}
                  </div>
                  
                  {currentCard.pronunciation && (
                    <div className="text-lg text-muted-foreground mb-8 flex items-center justify-center gap-2">
                      <Volume2 size={20} /> /{currentCard.pronunciation}/
                    </div>
                  )}
                  
                  <div className="w-full h-px bg-border my-6"></div>

                  <div className="text-left space-y-4">
                    <div>
                      <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Example</div>
                      <p className="text-xl font-serif text-foreground">"{currentCard.exampleSentence}"</p>
                    </div>
                    <p className="text-muted-foreground italic">"{currentCard.exampleTranslation}"</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

      </main>

      {/* Footer Controls */}
      <footer className="p-6 bg-card border-t border-border">
        <div className="max-w-lg mx-auto">
          {isFlipped ? (
            <div className="grid grid-cols-4 gap-2 md:gap-4 animate-in slide-in-from-bottom-4 duration-300">
              <Button 
                variant="outline" 
                className="flex flex-col h-auto py-3 border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
                onClick={() => handleReview('again')}
                disabled={reviewVocab.isPending}
              >
                <span className="font-bold mb-1">Again</span>
                <span className="text-[10px] text-muted-foreground uppercase">1m</span>
              </Button>
              <Button 
                variant="outline" 
                className="flex flex-col h-auto py-3 border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-600"
                onClick={() => handleReview('hard')}
                disabled={reviewVocab.isPending}
              >
                <span className="font-bold mb-1">Hard</span>
                <span className="text-[10px] text-muted-foreground uppercase">10m</span>
              </Button>
              <Button 
                variant="outline" 
                className="flex flex-col h-auto py-3 border-primary/30 hover:bg-primary/10 hover:text-primary"
                onClick={() => handleReview('good')}
                disabled={reviewVocab.isPending}
              >
                <span className="font-bold mb-1">Good</span>
                <span className="text-[10px] text-muted-foreground uppercase">1d</span>
              </Button>
              <Button 
                variant="outline" 
                className="flex flex-col h-auto py-3 border-secondary/30 hover:bg-secondary/10 hover:text-secondary"
                onClick={() => handleReview('easy')}
                disabled={reviewVocab.isPending}
              >
                <span className="font-bold mb-1">Easy</span>
                <span className="text-[10px] text-muted-foreground uppercase">4d</span>
              </Button>
            </div>
          ) : (
            <Button 
              size="lg" 
              className="w-full text-lg rounded-xl h-14"
              onClick={() => setIsFlipped(true)}
            >
              Show Answer
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
