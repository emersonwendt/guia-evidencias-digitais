import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Feedback from "./pages/Feedback";
import Vitimas from "./pages/Vitimas";
import Policiais from "./pages/Policiais";
import Imprimir from "./pages/Imprimir";
import { usePageTracking } from "./hooks/useAnalytics";
import { useSeo } from "./hooks/useSeo";

function Router() {
  // Track page views automatically
  usePageTracking();
  useSeo();
  
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/vitimas"} component={Vitimas} />
      <Route path={"/policiais"} component={Policiais} />
      <Route path={"/feedback"} component={Feedback} />
      <Route path={"/imprimir"} component={Imprimir} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
