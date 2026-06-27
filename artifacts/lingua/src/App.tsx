import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import LanguageSelection from "@/pages/language-selection";
import Dashboard from "@/pages/dashboard";
import Curriculum from "@/pages/curriculum";
import ModuleDetail from "@/pages/module-detail";
import LessonPlayer from "@/pages/lesson-player";
import VocabBank from "@/pages/vocab-bank";
import VocabReview from "@/pages/vocab-review";
import Practice from "@/pages/practice";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LanguageSelection} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/curriculum" component={Curriculum} />
      <Route path="/modules/:moduleId" component={ModuleDetail} />
      <Route path="/lessons/:lessonId" component={LessonPlayer} />
      <Route path="/vocab" component={VocabBank} />
      <Route path="/vocab/review" component={VocabReview} />
      <Route path="/practice" component={Practice} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
