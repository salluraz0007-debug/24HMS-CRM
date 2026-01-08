import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Star, ShieldCheck } from "lucide-react";
import type { Worker } from "@shared/routes";

interface WorkerCardProps {
  worker: Worker;
  onAction?: (worker: Worker) => void;
  actionLabel?: string;
  showVerification?: boolean;
}

export function WorkerCard({ worker, onAction, actionLabel, showVerification = true }: WorkerCardProps) {
  const isVerified = worker.verificationStatus === "verified";
  const bgStatus = worker.backgroundReportStatus;

  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-border/50">
      <div className="aspect-[4/3] relative overflow-hidden bg-muted">
        {worker.photoUrl ? (
          <img 
            src={worker.photoUrl} 
            alt="Worker" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary">
            No Photo
          </div>
        )}
        
        {showVerification && (
          <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
            <Badge variant={isVerified ? "default" : "secondary"} className={isVerified ? "bg-green-600 hover:bg-green-700" : ""}>
              {isVerified ? "Verified ID" : "Pending ID"}
            </Badge>
            {bgStatus === 'green' && (
              <Badge variant="default" className="bg-emerald-600 hover:bg-emerald-700 animate-in fade-in zoom-in duration-300">
                <ShieldCheck className="w-3 h-3 mr-1" />
                Background Clear
              </Badge>
            )}
            {bgStatus === 'red' && (
              <Badge variant="destructive">
                <ShieldCheck className="w-3 h-3 mr-1" />
                Background Failed
              </Badge>
            )}
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-display font-bold text-xl text-foreground capitalize">{worker.jobType}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" /> {worker.location}
            </p>
          </div>
          <div className="flex items-center gap-1 bg-primary/5 px-2 py-1 rounded-md">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold">4.8</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          <Badge variant="outline" className="bg-accent/10 border-accent/20 text-accent-foreground">
            Full Time
          </Badge>
          <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary">
            Live-in Available
          </Badge>
        </div>

        {onAction && actionLabel && (
          <Button 
            onClick={() => onAction(worker)}
            className="w-full mt-6 font-medium shadow-lg shadow-primary/20"
          >
            {actionLabel}
          </Button>
        )}
      </div>
    </Card>
  );
}
