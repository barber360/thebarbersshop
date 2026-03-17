import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { BOOKING_URL } from "@/config";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import LinkInBio from "@/pages/LinkInBio";

const queryClient = new QueryClient();

// Component to handle redirect
function BookRedirect() {
  useEffect(() => {
    window.location.href = BOOKING_URL;
  }, []);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Home} />
      <Route path="/team" component={Home} />
      <Route path="/contact" component={Home} />
      <Route path="/book" component={BookRedirect} />
      <Route path="/link" component={LinkInBio} />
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
