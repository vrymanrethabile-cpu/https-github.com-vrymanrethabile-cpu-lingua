import { useState } from "react";
import { useLocation } from "wouter";
import { useListLanguages, useSelectLanguage, getGetProgressQueryKey, getGetDashboardQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Globe, Users, ArrowRight, Search, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const FULL_CURRICULUM_IDS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

const DIFFICULTY_LABEL: Record<string, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  very_hard: "Very Hard",
};

const DIFFICULTY_VARIANT: Record<string, "secondary" | "outline" | "default" | "destructive"> = {
  easy: "secondary",
  medium: "outline",
  hard: "default",
  very_hard: "destructive",
};

export default function LanguageSelection() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { data: languages, isLoading } = useListLanguages();
  const selectLanguage = useSelectLanguage();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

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

  const filtered = languages?.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.nativeName.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  const featured = filtered.filter((l) => FULL_CURRICULUM_IDS.has(l.id));
  const others = filtered.filter((l) => !FULL_CURRICULUM_IDS.has(l.id));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-4xl space-y-6">
          <Skeleton className="h-12 w-64 mx-auto" />
          <Skeleton className="h-6 w-96 mx-auto" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-36 w-full" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-16 px-6">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center mb-6">
            <Globe size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-foreground">Choose your path.</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Commit to a language for 3 months. We'll guide you from first words to confident conversation.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-sm mx-auto">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search languages…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Featured — full curriculum available */}
        {featured.length > 0 && !search && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={16} className="text-primary" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Full 3-Month Curriculum</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featured.map((lang) => (
                <LanguageCard
                  key={lang.id}
                  lang={lang}
                  selected={selectedId === lang.id}
                  hasCurriculum={true}
                  onClick={() => setSelectedId(lang.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* All other languages */}
        {others.length > 0 && (
          <div className="mb-10">
            {!search && (
              <div className="flex items-center gap-2 mb-4">
                <Globe size={16} className="text-muted-foreground" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Conversation Practice Only</h2>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {others.map((lang) => (
                <LanguageCard
                  key={lang.id}
                  lang={lang}
                  selected={selectedId === lang.id}
                  hasCurriculum={false}
                  onClick={() => setSelectedId(lang.id)}
                />
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg font-medium">No languages found for "{search}"</p>
            <p className="text-sm mt-2">Try a different search term</p>
          </div>
        )}

        {/* CTA */}
        <div className="sticky bottom-6 flex justify-center mt-6">
          <div className="bg-background/80 backdrop-blur-sm border border-border rounded-2xl px-6 py-4 shadow-xl flex items-center gap-6">
            {selectedId ? (
              <p className="text-sm font-medium text-foreground">
                <span className="text-3xl mr-2">{languages?.find(l => l.id === selectedId)?.flag}</span>
                {languages?.find(l => l.id === selectedId)?.name} selected
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">Select a language above to continue</p>
            )}
            <Button
              size="lg"
              className="rounded-full px-8 font-medium shadow-sm"
              disabled={!selectedId || selectLanguage.isPending}
              onClick={handleSelect}
            >
              {selectLanguage.isPending ? "Setting up…" : "Begin Journey"}
              {!selectLanguage.isPending && <ArrowRight size={18} className="ml-2" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LanguageCard({
  lang,
  selected,
  hasCurriculum,
  onClick,
}: {
  lang: { id: number; name: string; nativeName: string; flag: string; difficulty: string; speakerCount: string; description?: string | null };
  selected: boolean;
  hasCurriculum: boolean;
  onClick: () => void;
}) {
  return (
    <Card
      onClick={onClick}
      className={`cursor-pointer transition-all duration-200 ${
        selected
          ? "ring-2 ring-primary border-primary shadow-md bg-primary/5"
          : "hover:border-primary/40 hover:shadow-sm"
      }`}
    >
      <CardContent className="p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-3xl leading-none">{lang.flag}</span>
            <div>
              <h3 className="font-serif font-bold text-foreground text-lg leading-tight">{lang.name}</h3>
              <p className="text-xs text-muted-foreground">{lang.nativeName}</p>
            </div>
          </div>
          <Badge variant={DIFFICULTY_VARIANT[lang.difficulty] ?? "outline"} className="text-xs shrink-0">
            {DIFFICULTY_LABEL[lang.difficulty] ?? lang.difficulty}
          </Badge>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2">
          {lang.description || `Learn ${lang.name} from the ground up.`}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-full">
            <Users size={11} className="mr-1" />
            {lang.speakerCount}
          </div>
          {hasCurriculum && (
            <div className="flex items-center text-xs text-primary font-medium bg-primary/10 px-2.5 py-1 rounded-full">
              <BookOpen size={11} className="mr-1" />
              Full curriculum
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
