import { useState } from "react";
import { useLocation } from "wouter";
import { useListLanguages, useSelectLanguage, getGetProgressQueryKey, getGetDashboardQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, Users, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function LanguageSelection() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { data: languages, isLoading } = useListLanguages();
  const selectLanguage = useSelectLanguage();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleSelect = () => {
    if (!selectedId) return;
    selectLanguage.mutate({ data: { languageId: selectedId } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetDashboardQueryKey() });
        setLocation("/dashboard");
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-2xl space-y-6">
          <Skeleton className="h-12 w-64 mx-auto" />
          <Skeleton className="h-6 w-96 mx-auto" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-16 px-6">
      <div className="w-full max-w-3xl">
        <div className="text-center space-y-4 mb-16">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center mb-6">
            <Globe size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-foreground">Choose your path.</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Commit to a language for the next 3 months. We'll guide you from your first words to confident conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {languages?.map((lang) => (
            <Card 
              key={lang.id} 
              className={`cursor-pointer transition-all duration-300 hover:shadow-md ${selectedId === lang.id ? 'ring-2 ring-primary border-primary shadow-md bg-primary/5' : 'hover:border-primary/50'}`}
              onClick={() => setSelectedId(lang.id)}
            >
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-foreground flex items-center gap-2">
                      <span className="text-3xl">{lang.flag}</span>
                      {lang.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium mt-1">{lang.nativeName}</p>
                  </div>
                  <Badge variant={lang.difficulty === 'easy' ? 'secondary' : lang.difficulty === 'medium' ? 'outline' : 'destructive'}>
                    {lang.difficulty.replace('_', ' ')}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-6 flex-1">
                  {lang.description || `Learn ${lang.name} from scratch.`}
                </p>

                <div className="flex items-center text-xs text-muted-foreground font-medium bg-muted/50 w-fit px-3 py-1.5 rounded-full">
                  <Users size={14} className="mr-1.5" />
                  {lang.speakerCount} speakers
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button 
            size="lg" 
            className="rounded-full px-8 text-lg font-medium shadow-sm transition-all"
            disabled={!selectedId || selectLanguage.isPending}
            onClick={handleSelect}
          >
            {selectLanguage.isPending ? "Setting up..." : "Begin Journey"}
            {!selectLanguage.isPending && <ArrowRight size={20} className="ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
