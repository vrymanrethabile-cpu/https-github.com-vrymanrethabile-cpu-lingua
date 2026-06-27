import { useGetDashboard } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Flame, Star, BookOpen, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: dashboard, isLoading } = useGetDashboard();

  if (isLoading) {
    return (
      <Layout>
        <div className="space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
          <Skeleton className="h-64" />
        </div>
      </Layout>
    );
  }

  if (!dashboard) {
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

  const { progress, currentLanguage, moduleProgress, vocabDueCount, recentXp } = dashboard;
  
  // Find next module to continue
  const nextModule = moduleProgress?.find(m => m.isUnlocked && m.completedLessons !== m.lessonCount);

  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{currentLanguage.flag}</span>
            <h1 className="text-3xl font-serif font-bold text-foreground">
              Learning {currentLanguage.name}
            </h1>
          </div>
          <p className="text-muted-foreground">Welcome back. Keep your momentum going.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Flame size={24} />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Current Streak</div>
                <div className="text-2xl font-bold font-serif">{progress?.currentStreak || 0} Days</div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                <Star size={24} />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Total XP</div>
                <div className="text-2xl font-bold font-serif">{progress?.totalXp || 0}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Clock size={24} />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Today's Practice</div>
                <div className="text-2xl font-bold font-serif">{progress?.todayMinutes || 0} / {progress?.dailyGoalMinutes || 15}m</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {vocabDueCount > 0 && (
          <Card className="border-secondary/30 bg-secondary/5">
            <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif text-foreground">Vocab Reviews Due</h3>
                  <p className="text-muted-foreground">You have {vocabDueCount} words to review today.</p>
                </div>
              </div>
              <Button asChild className="w-full md:w-auto bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                <Link href="/vocab/review">Start Review</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          <h2 className="text-2xl font-serif font-bold">Your Path</h2>
          {nextModule ? (
            <Card className="overflow-hidden">
              <div className="h-2 bg-primary/20">
                <div 
                  className="h-full bg-primary" 
                  style={{ width: `${(nextModule.completedLessons || 0) / (nextModule.lessonCount || 1) * 100}%` }}
                />
              </div>
              <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="text-sm font-medium text-primary mb-1">
                    Month {nextModule.monthNumber}, Week {nextModule.weekNumber}
                  </div>
                  <h3 className="text-xl font-bold font-serif mb-2">{nextModule.title}</h3>
                  <p className="text-muted-foreground mb-4">{nextModule.description}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                    <BookOpen size={16} />
                    {nextModule.completedLessons} / {nextModule.lessonCount} Lessons Completed
                  </div>
                </div>
                <Button asChild size="lg" className="w-full md:w-auto rounded-xl">
                  <Link href={`/modules/${nextModule.id}`}>
                    Continue <ArrowRight size={18} className="ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">You've completed all available modules! Great job.</p>
              </CardContent>
            </Card>
          )}
        </div>

      </div>
    </Layout>
  );
}
