import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

// Placeholder pages for routing structure
const About = () => <div className="pt-32 pb-20 container-custom text-center"><h1 className="text-4xl font-bold mb-4">About Us</h1><p>Content coming soon...</p></div>;
const Services = () => <div className="pt-32 pb-20 container-custom text-center"><h1 className="text-4xl font-bold mb-4">Services</h1><p>Content coming soon...</p></div>;
const Clients = () => <div className="pt-32 pb-20 container-custom text-center"><h1 className="text-4xl font-bold mb-4">Our Clients</h1><p>Content coming soon...</p></div>;
const Contact = () => <div className="pt-32 pb-20 container-custom text-center"><h1 className="text-4xl font-bold mb-4">Contact Us</h1><p>Content coming soon...</p></div>;

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/clients" component={Clients} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen bg-background font-sans antialiased">
          <Navbar />
          <main className="flex-grow">
            <Router />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
