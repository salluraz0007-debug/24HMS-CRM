import { useWorkers, useUpdateWorker } from "@/hooks/use-workers";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Check, X } from "lucide-react";

export default function VerifyPage() {
  const { data: workers = [], isLoading } = useWorkers();
  const updateWorker = useUpdateWorker();

  if (isLoading) return <div>Loading...</div>;

  const handleVerify = (id: number, status: 'verified' | 'rejected') => {
    updateWorker.mutate({ id, verificationStatus: status });
  };

  const handleBackgroundCheck = (id: number, status: 'green' | 'red') => {
    updateWorker.mutate({ id, backgroundReportStatus: status });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold text-primary">Verification Center</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Verifications</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Worker</TableHead>
                <TableHead>Job Type</TableHead>
                <TableHead>ID Status</TableHead>
                <TableHead>BG Report</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workers.map((worker) => (
                <TableRow key={worker.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                        {worker.photoUrl ? (
                          <img src={worker.photoUrl} className="w-full h-full object-cover" />
                        ) : "N/A"}
                      </div>
                      <span>Worker #{worker.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>{worker.jobType}</TableCell>
                  <TableCell>
                    <Badge variant={worker.verificationStatus === 'verified' ? 'default' : 'secondary'}>
                      {worker.verificationStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                     <Badge variant={worker.backgroundReportStatus === 'green' ? 'default' : 'outline'} className={worker.backgroundReportStatus === 'green' ? 'bg-green-600' : ''}>
                      {worker.backgroundReportStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button size="sm" variant="outline" className="text-green-600 hover:text-green-700 hover:bg-green-50" onClick={() => handleVerify(worker.id, 'verified')}>
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => handleVerify(worker.id, 'rejected')}>
                      <X className="w-4 h-4" />
                    </Button>
                    <span className="text-muted-foreground mx-2">|</span>
                    <Button size="sm" variant="secondary" onClick={() => handleBackgroundCheck(worker.id, 'green')}>
                      Set Green
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
