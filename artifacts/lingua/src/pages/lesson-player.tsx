import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { useGetLesson, useCompleteLesson, useSubmitExercise, getGetProgressQueryKey, getGetDashboardQueryKey, getGetLessonQueryKey, getListLessonsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { X, Volume2, ArrowRight, CheckCircle2, HelpCircle, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

type Step = 'intro' | 'vocab' | 'exercises' | 'completion';

export default function LessonPlayer() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const id = parseInt(lessonId || "0", 10);
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: lesson, isLoading } = useGetLesson(id, {
    query: { enabled: !!id }
  });

  const completeLesson = useCompleteLesson();
  const submitExercise = useSubmitExercise();

  const [currentStep, setCurrentStep] = useState<Step>('intro');
  const [vocabIndex, setVocabIndex] = useState(0);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  
  // Interaction states
  const [cardFlipped, setCardFlipped] = useState(false);
  const [exerciseAnswer, setExerciseAnswer] = useState("");
  const [exerciseResult, setExerciseResult] = useState<{correct: boolean; explanation?: string | null} | null>(null);

  // Skip intro if none
  if (lesson && currentStep === 'intro' && !lesson.introduction) {
    if (lesson.vocabCards?.length > 0) setCurrentStep('vocab');
    else if (lesson.exercises?.length > 0) setCurrentStep('exercises');
    else setCurrentStep('completion');
  }

  const handleNextStep = () => {
    if (currentStep === 'intro') {
      if (lesson?.vocabCards?.length) setCurrentStep('vocab');
      else if (lesson?.exercises?.length) setCurrentStep('exercises');
      else setCurrentStep('completion');
    } else if (currentStep === 'vocab') {
      if (vocabIndex < (lesson?.vocabCards?.length || 0) - 1) {
        setVocabIndex(prev => prev + 1);
        setCardFlipped(false);
      } else {
        if (lesson?.exercises?.length) setCurrentStep('exercises');
        else setCurrentStep('completion');
      }
    } else if (currentStep === 'exercises') {
      if (exerciseResult) {
        // Moving to next exercise after seeing result
        if (exerciseIndex < (lesson?.exercises?.length || 0) - 1) {
          setExerciseIndex(prev => prev + 1);
          setExerciseAnswer("");
          setExerciseResult(null);
        } else {
          setCurrentStep('completion');
        }
      } else {
        // Submitting current exercise
        const currentEx = lesson?.exercises[exerciseIndex];
        if (!currentEx || !exerciseAnswer) return;

        submitExercise.mutate({
          exerciseId: currentEx.id,
          data: { answer: exerciseAnswer }
        }, {
          onSuccess: (res) => {
            setExerciseResult({ correct: res.correct, explanation: res.explanation });
          }
        });
      }
    }
  };

  const handleComplete = () => {
    if (!lesson) return;
    completeLesson.mutate({
      data: { lessonId: lesson.id, minutesSpent: 10, xpEarned: lesson.xpReward }
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetDashboardQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetLessonQueryKey(lesson.id) });
        queryClient.invalidateQueries({ queryKey: getListLessonsQueryKey(lesson.moduleId) });
        setLocation(`/modules/${lesson.moduleId}`);
      }
    });
  };

  if (isLoading) {
    return (
      <div className="h-screen bg-background flex flex-col p-6">
        <Skeleton className="h-2 w-full mb-8" />
        <div className="flex-1 flex items-center justify-center">
          <Skeleton className="h-96 w-full max-w-lg" />
        </div>
      </div>
    );
  }

  if (!lesson) return <div>Lesson not found</div>;

  // Calculate progress
  let progress = 0;
  const totalItems = (lesson.introduction ? 1 : 0) + (lesson.vocabCards?.length || 0) + (lesson.exercises?.length || 0) + 1; // +1 for completion
  let currentItem = 0;
  
  if (currentStep === 'intro') currentItem = 0;
  else if (currentStep === 'vocab') currentItem = (lesson.introduction ? 1 : 0) + vocabIndex;
  else if (currentStep === 'exercises') currentItem = (lesson.introduction ? 1 : 0) + (lesson.vocabCards?.length || 0) + exerciseIndex;
  else if (currentStep === 'completion') currentItem = totalItems;

  progress = (currentItem / totalItems) * 100;

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card">
        <Button variant="ghost" size="icon" onClick={() => setLocation(`/modules/${lesson.moduleId}`)}>
          <X size={24} className="text-muted-foreground" />
        </Button>
        <div className="flex-1 max-w-xl mx-8">
          <Progress value={progress} className="h-3" />
        </div>
        <div className="w-10"></div> {/* Spacer for balance */}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto flex flex-col items-center p-6 pb-24">
        <div className="w-full max-w-2xl flex-1 flex flex-col justify-center py-8">
          
          {/* INTRO STEP */}
          {currentStep === 'intro' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <BookOpen size={32} />
              </div>
              <h1 className="text-4xl font-serif font-bold text-foreground">{lesson.title}</h1>
              <div className="prose prose-lg dark:prose-invert">
                <p className="text-xl leading-relaxed text-muted-foreground">{lesson.introduction}</p>
              </div>
            </div>
          )}

          {/* VOCAB STEP */}
          {currentStep === 'vocab' && lesson.vocabCards && (
            <div className="w-full flex-1 flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-500">
              <h2 className="text-center font-bold text-muted-foreground uppercase tracking-wider mb-8">New Vocabulary</h2>
              <div 
                className="relative w-full max-w-md aspect-[3/4] cursor-pointer"
                style={{ perspective: "1000px" }}
                onClick={() => setCardFlipped(true)}
              >
                <div 
                  className={`w-full h-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] absolute inset-0 rounded-3xl shadow-xl`}
                  style={{ 
                    transformStyle: "preserve-3d",
                    transform: cardFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                  }}
                >
                  {/* Front */}
                  <Card className="absolute inset-0 backface-hidden border-2 flex items-center justify-center bg-card" style={{ backfaceVisibility: "hidden" }}>
                    <CardContent className="text-center p-8">
                      <div className="text-5xl font-bold font-serif mb-4">{lesson.vocabCards[vocabIndex].word}</div>
                      <p className="text-muted-foreground font-medium animate-pulse">Tap to reveal</p>
                    </CardContent>
                  </Card>

                  {/* Back */}
                  <Card className="absolute inset-0 backface-hidden border-2 flex flex-col items-center justify-center bg-card" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                    <CardContent className="text-center p-8 w-full">
                      <div className="text-4xl font-bold font-serif text-primary mb-2">
                        {lesson.vocabCards[vocabIndex].translation}
                      </div>
                      {lesson.vocabCards[vocabIndex].pronunciation && (
                        <div className="text-lg text-muted-foreground mb-8 flex items-center justify-center gap-2">
                          <Volume2 size={20} /> /{lesson.vocabCards[vocabIndex].pronunciation}/
                        </div>
                      )}
                      
                      <div className="space-y-3 bg-muted/30 p-6 rounded-2xl w-full text-left">
                        <p className="text-lg font-medium">"{lesson.vocabCards[vocabIndex].exampleSentence}"</p>
                        <p className="text-muted-foreground">"{lesson.vocabCards[vocabIndex].exampleTranslation}"</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* EXERCISES STEP */}
          {currentStep === 'exercises' && lesson.exercises && (
            <div className="w-full flex-1 flex flex-col max-w-xl mx-auto py-8 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-8">
                {lesson.exercises[exerciseIndex].question}
              </h2>

              <div className="flex-1">
                {lesson.exercises[exerciseIndex].type === 'multiple_choice' && (
                  <RadioGroup value={exerciseAnswer} onValueChange={setExerciseAnswer} className="space-y-3">
                    {lesson.exercises[exerciseIndex].options.map((option, i) => (
                      <Label
                        key={i}
                        className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
                          ${exerciseAnswer === option ? 'border-primary bg-primary/5 shadow-sm' : 'border-border hover:border-primary/50'}
                          ${exerciseResult && option === lesson.exercises[exerciseIndex].correctAnswer ? 'border-secondary bg-secondary/10' : ''}
                          ${exerciseResult && exerciseAnswer === option && !exerciseResult.correct ? 'border-destructive bg-destructive/10' : ''}
                        `}
                      >
                        <RadioGroupItem value={option} className="sr-only" />
                        <span className="text-lg font-medium">{option}</span>
                        {exerciseResult && option === lesson.exercises[exerciseIndex].correctAnswer && (
                          <CheckCircle2 size={20} className="ml-auto text-secondary" />
                        )}
                        {exerciseResult && exerciseAnswer === option && !exerciseResult.correct && (
                          <X size={20} className="ml-auto text-destructive" />
                        )}
                      </Label>
                    ))}
                  </RadioGroup>
                )}

                {lesson.exercises[exerciseIndex].type === 'translation' && (
                  <div className="space-y-4">
                    <Input 
                      value={exerciseAnswer} 
                      onChange={(e) => setExerciseAnswer(e.target.value)} 
                      placeholder="Type the translation..."
                      className="text-lg p-6 h-auto"
                      disabled={!!exerciseResult}
                    />
                    {exerciseResult && (
                      <div className={`p-4 rounded-xl flex items-start gap-3 ${exerciseResult.correct ? 'bg-secondary/10 text-secondary-foreground' : 'bg-destructive/10 text-destructive-foreground'}`}>
                        {exerciseResult.correct ? <CheckCircle2 className="shrink-0 text-secondary" /> : <X className="shrink-0 text-destructive" />}
                        <div>
                          <div className="font-bold mb-1">{exerciseResult.correct ? 'Correct!' : 'Not quite right.'}</div>
                          {!exerciseResult.correct && <div className="mb-2">Correct answer: <strong>{lesson.exercises[exerciseIndex].correctAnswer}</strong></div>}
                          {exerciseResult.explanation && <div className="text-sm opacity-90">{exerciseResult.explanation}</div>}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* COMPLETION STEP */}
          {currentStep === 'completion' && (
            <div className="w-full flex-1 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-700">
              <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mb-8">
                <CheckCircle2 size={48} className="text-secondary" />
              </div>
              <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Lesson Complete!</h1>
              <p className="text-xl text-muted-foreground mb-8">Great job finishing "{lesson.title}".</p>
              
              <Card className="w-full max-w-sm bg-card border-border shadow-md">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="text-left">
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">XP Earned</div>
                    <div className="text-3xl font-bold font-serif text-primary">+{lesson.xpReward}</div>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Time</div>
                    <div className="text-3xl font-bold font-serif">~{lesson.estimatedMinutes}m</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

        </div>
      </main>

      {/* Footer / Controls */}
      <footer className="fixed bottom-0 left-0 right-0 p-6 border-t border-border bg-card/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          {currentStep === 'exercises' && !exerciseResult && lesson?.exercises?.[exerciseIndex]?.hint ? (
             <Button variant="ghost" size="sm" className="text-muted-foreground">
               <HelpCircle size={18} className="mr-2" /> Hint
             </Button>
          ) : (
            <div></div>
          )}

          {currentStep === 'completion' ? (
            <Button 
              size="lg" 
              className="w-full md:w-auto px-12 rounded-full text-lg shadow-lg"
              onClick={handleComplete}
              disabled={completeLesson.isPending}
            >
              {completeLesson.isPending ? "Saving..." : "Continue"}
            </Button>
          ) : (
            <Button 
              size="lg" 
              className={`w-full md:w-auto px-12 rounded-full text-lg shadow-lg transition-all
                ${currentStep === 'exercises' && exerciseResult ? (exerciseResult.correct ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground' : 'bg-destructive hover:bg-destructive/90 text-destructive-foreground') : ''}
              `}
              onClick={handleNextStep}
              disabled={
                (currentStep === 'vocab' && !cardFlipped) ||
                (currentStep === 'exercises' && !exerciseAnswer && !exerciseResult) ||
                submitExercise.isPending
              }
            >
              {submitExercise.isPending ? "..." : 
               currentStep === 'exercises' && !exerciseResult ? "Check" : "Continue"}
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
