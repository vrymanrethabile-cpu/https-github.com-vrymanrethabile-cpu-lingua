import { useGetDashboard, useListModules } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Lock, CheckCircle2, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function Curriculum() {
  const { data: dashboard, isLoading: isDashLoading } = useGetDashboard();
  const languageId = dashboard?.currentLanguage?.id;

  const { data: modules, isLoading: isModulesLoading } = useListModules(languageId || 0, {
    query: { enabled: !!languageId }
  });

  if (isDashLoading || isModulesLoading) {
    return (
      <Layout>
        <div className="space-y-8">
          <Skeleton className="h-12 w-48" />
          <div className="space-y-6">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-40 w-full" />)}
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

  // Group modules by month
  const modulesByMonth = modules?.reduce((acc, module) => {
    const month = module.monthNumber;
    if (!acc[month]) acc[month] = [];
    acc[month].push(module);
    return acc;
  }, {} as Record<number, typeof modules>);

  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
            3-Month Curriculum
          </h1>
          <p className="text-muted-foreground">
            Your structured path to fluency in {dashboard?.currentLanguage.name}.
          </p>
        </header>

        <div className="space-y-12">
          {[1, 2, 3].map((month) => {
            const monthModules = modulesByMonth?.[month] || [];
            if (monthModules.length === 0) return null;

            return (
              <div key={month} className="space-y-4">
                <h2 className="text-2xl font-serif font-bold flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm">
                    {month}
                  </span>
                  Month {month}
                </h2>

                <div className="grid grid-cols-1 gap-4">
                  {monthModules.map((module) => {
                    const isCompleted = module.completedLessons === module.lessonCount && module.lessonCount > 0;
                    const progress = module.lessonCount > 0 ? (module.completedLessons || 0) / module.lessonCount * 100 : 0;

                    return (
                      <Card 
                        key={module.id} 
                        className={`overflow-hidden transition-all ${!module.isUnlocked ? 'opacity-60 bg-muted/50' : 'hover:border-primary/50'}`}
                      >
                        <div className="flex flex-col md:flex-row">
                          <div className={`w-full md:w-2 ${isCompleted ? 'bg-secondary' : module.isUnlocked ? 'bg-primary' : 'bg-muted'}`} />
                          
                          <div className="p-6 flex-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                  Week {module.weekNumber}
                                </span>
                                {isCompleted && (
                                  <Badge variant="secondary" className="bg-secondary/20 text-secondary border-none h-5 px-1.5">
                                    <CheckCircle2 size={12} className="mr-1" /> Completed
                                  </Badge>
                                )}
                              </div>
                              
                              <h3 className="text-xl font-bold font-serif mb-2 flex items-center gap-2">
                                {module.title}
                                {!module.isUnlocked && <Lock size={16} className="text-muted-foreground" />}
                              </h3>
                              <p className="text-muted-foreground text-sm mb-4">
                                {module.description}
                              </p>
                              
                              <div className="flex items-center gap-4 text-sm font-medium">
                                <div className="flex items-center gap-1.5 text-muted-foreground">
                                  <BookOpen size={16} />
                                  {module.completedLessons || 0} / {module.lessonCount} Lessons
                                </div>
                                <div className="flex-1 max-w-[200px]">
                                  <Progress value={progress} className="h-2" />
                                </div>
                              </div>
                            </div>

                            {module.isUnlocked ? (
                              <Button asChild variant={isCompleted ? "outline" : "default"} className="w-full md:w-auto">
                                <Link href={`/modules/${module.id}`}>
                                  {isCompleted ? 'Review' : 'Continue'} <ChevronRight size={16} className="ml-1" />
                                </Link>
                              </Button>
                            ) : (
                              <Button disabled variant="outline" className="w-full md:w-auto">
                                Locked
                              </Button>
                            )}
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
