import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Index from "./pages/Index";
import ArithmeticGame from "./pages/ArithmeticGame";
import AdvancedGame from "./pages/AdvancedGame";
import Leaderboard from "./pages/Leaderboard";
import JobListings from "./pages/JobListings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/arithmetic" element={<ArithmeticGame />} />
          <Route path="/advanced" element={<AdvancedGame />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/jobs" element={<JobListings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
