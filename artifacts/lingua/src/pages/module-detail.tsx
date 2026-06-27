import { useListLessons } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, CheckCircle2, Lock, ArrowLeft, Clock, BookOpen, Headphones, MessageCircle, FileText, Repeat } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ModuleDetail() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const id = parseInt(moduleId || "0", 10);

  const { data: lessons, isLoading } = useListLessons(id, {
    query: { enabled: !!id }
  });

  const getLessonIcon = (type: string) => {
    switch(type) {
      case 'vocabulary': return <BookOpen size={18} />;
      case 'grammar': return <FileText size={18} />;
      case 'conversation': return <MessageCircle size={18} />;
      case 'listening': return <Headphones size={18} />;
      case 'reading': return <FileText size={18} />;
      case 'review': return <Repeat size={18} />;
      default: return <BookOpen size={18} />;
    }
  };

  const getLessonColor = (type: string) => {
    switch(type) {
      case 'vocabulary': return 'bg-blue-100 text-blue-700';
      case 'grammar': return 'bg-purple-100 text-purple-700';
      case 'conversation': return 'bg-orange-100 text-orange-700';
      case 'listening': return 'bg-yellow-100 text-yellow-700';
      case 'reading': return 'bg-teal-100 text-teal-700';
      case 'review': return 'bg-secondary/20 text-secondary';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-12 w-64" />
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24 w-full" />)}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <Button variant="ghost" size="sm" asChild className="-ml-3 text-muted-foreground">
          <Link href="/curriculum">
            <ArrowLeft size={16} className="mr-2" /> Back to Curriculum
          </Link>
        </Button>

        <header>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
            Module Lessons
          </h1>
          <p className="text-muted-foreground">
            Complete all lessons in order to unlock the next module.
          </p>
        </header>

        <div className="space-y-4 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-border hidden md:block" />

          {lessons?.map((lesson, index) => {
            const isUnlocked = lesson.isUnlocked !== false;
            
            return (
              <div key={lesson.id} className="relative flex items-center md:items-stretch md:pl-16">
                {/* Timeline node */}
                <div className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-background z-10 
                  ${lesson.isCompleted ? 'bg-secondary' : isUnlocked ? 'bg-primary' : 'bg-muted-foreground'}
                " />

                <Card className={`w-full transition-all duration-300 ${!isUnlocked ? 'opacity-60 bg-muted/30' : lesson.isCompleted ? 'border-secondary/30 bg-secondary/5' : 'hover:border-primary/50'}`}>
                  <CardContent className="p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getLessonColor(lesson.type)}`}>
                        {getLessonIcon(lesson.type)}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="uppercase text-[10px] font-bold tracking-wider">
                            Lesson {index + 1}
                          </Badge>
                          {lesson.isCompleted && (
                            <Badge variant="secondary" className="bg-secondary/20 text-secondary border-none h-5 px-1.5 text-[10px]">
                              <CheckCircle2 size={12} className="mr-1" /> Done
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-lg font-bold font-serif text-foreground">
                          {lesson.title}
                        </h3>
                        <div className="flex items-center gap-4 mt-2 text-xs font-medium text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock size={14} /> {lesson.estimatedMinutes} min
                          </span>
                          <span className="flex items-center gap-1">
                            <Star size={14} /> {lesson.xpReward} XP
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-auto mt-2 md:mt-0 flex justify-end">
                      {isUnlocked ? (
                        <Button asChild variant={lesson.isCompleted ? "outline" : "default"} className="w-full md:w-auto rounded-full">
                          <Link href={`/lessons/${lesson.id}`}>
                            {lesson.isCompleted ? 'Review' : 'Start Lesson'} <Play size={16} className="ml-2 fill-current" />
                          </Link>
                        </Button>
                      ) : (
                        <Button disabled variant="outline" className="w-full md:w-auto rounded-full">
                          <Lock size={16} className="mr-2" /> Locked
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

// Temporary internal Star component to avoid missing import if lucide-react doesn't have it
function Star(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
}
