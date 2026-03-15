import { useAuth } from "@/hooks/use-auth";
import { useWorkers } from "@/hooks/use-workers";
import { StatsCard } from "@/components/stats-card";
import { Users, UserCheck, Clock, AlertTriangle } from "lucide-react";
import { WorkerCard } from "@/components/worker-card";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: workers = [] } = useWorkers();
  const [, setLocation] = useLocation();

  if (!user) return null;

  // Render different dashboards based on role
  if (user.role === "client") {
    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Browse Workers</h1>
            <p className="text-muted-foreground mt-1">Find the perfect help for your home</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {workers.map((worker) => (
            <WorkerCard 
              key={worker.id} 
              worker={worker} 
              actionLabel="View Profile" 
              onAction={(w) => setLocation(`/worker/${w.id}`)} 
            />
          ))}
          {workers.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground bg-card rounded-xl border border-dashed">
              No workers found. Check back later!
            </div>
          )}
        </div>
      </div>
    );
  }

  // Admin/Super Admin Dashboard
  if (user.role === "super_admin" || user.role === "admin") {
    const verifiedWorkers = workers.filter(w => w.verificationStatus === 'verified').length;
    const pendingWorkers = workers.filter(w => w.verificationStatus === 'pending').length;
    const bgChecked = workers.filter(w => w.backgroundReportStatus === 'green').length;

    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">System Control Center</h1>
            <p className="text-muted-foreground mt-1">Manage workers, clients, and platform security</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Users className="w-4 h-4" />
            Add New Staff
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard title="Platform Staff" value={workers.length} icon={Users} trend="+12%" trendUp />
          <StatsCard title="Identity Verified" value={verifiedWorkers} icon={UserCheck} />
          <StatsCard title="Pending Checks" value={pendingWorkers} icon={Clock} trend="Needs Action" />
          <StatsCard title="Clear History" value={bgChecked} icon={AlertTriangle} trendUp />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Recent Staff Registrations</h2>
              <Button variant="ghost" size="sm" onClick={() => setLocation('/verify')}>View All</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workers.slice(0, 4).map(w => (
                <WorkerCard 
                  key={w.id} 
                  worker={w} 
                  actionLabel="Run Verification" 
                  onAction={() => setLocation(`/verify`)} 
                />
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Quick Actions</h2>
            <div className="bg-card rounded-xl border p-4 space-y-3">
              <Button className="w-full justify-start gap-3" variant="ghost">
                <UserCheck className="w-4 h-4" />
                Audit Logs
              </Button>
              <Button className="w-full justify-start gap-3" variant="ghost">
                <Clock className="w-4 h-4" />
                Schedule Interviews
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Worker Dashboard
  if (user.role === "worker") {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="bg-card rounded-xl border shadow-sm p-8 text-center">
          <h1 className="text-2xl font-display font-bold mb-2">Welcome, {user.name}</h1>
          <p className="text-muted-foreground mb-6">Complete your profile to get hired faster.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="p-4 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium text-muted-foreground">Status</span>
              <p className="font-bold text-primary mt-1">Active</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium text-muted-foreground">Documents</span>
              <p className="font-bold text-yellow-600 mt-1">Pending</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium text-muted-foreground">Job Type</span>
              <p className="font-bold text-foreground mt-1">Not Set</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <div>Access Denied</div>;
}
