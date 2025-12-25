import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

import NotFound from "@/pages/not-found";
import AuthPage from "@/pages/auth";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import VerifyPage from "@/pages/verify";
import VideoInterview from "@/pages/video-interview";

function ProtectedRoute({ component: Component, allowedRoles }: { component: any, allowedRoles?: string[] }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return <Redirect to="/login" />;
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Redirect to="/dashboard" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Layout>
      <Switch>
        {/* Public Routes */}
        <Route path="/" component={Home} />
        <Route path="/login" component={AuthPage} />
        <Route path="/register" component={AuthPage} />

        {/* Protected Routes */}
        <Route path="/dashboard">
          {() => <ProtectedRoute component={Dashboard} />}
        </Route>
        
        {/* Admin Routes */}
        <Route path="/verify">
          {() => <ProtectedRoute component={VerifyPage} allowedRoles={['super_admin', 'admin']} />}
        </Route>
        <Route path="/users">
          {() => <ProtectedRoute component={() => <div>User Management (Super Admin)</div>} allowedRoles={['super_admin']} />}
        </Route>
        <Route path="/logs">
          {() => <ProtectedRoute component={() => <div>System Logs</div>} allowedRoles={['super_admin']} />}
        </Route>

        {/* Client Routes */}
        <Route path="/interview/:roomName">
          {() => <ProtectedRoute component={VideoInterview} allowedRoles={['client', 'admin']} />}
        </Route>

        {/* Worker Routes */}
        <Route path="/uploads">
          {() => <ProtectedRoute component={() => <div>Upload Documents</div>} allowedRoles={['worker']} />}
        </Route>

        {/* Fallback */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
