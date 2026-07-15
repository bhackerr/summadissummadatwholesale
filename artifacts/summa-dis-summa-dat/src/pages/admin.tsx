import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useListApplications, useDeleteApplication, getListApplicationsQueryKey } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2 } from 'lucide-react';
import { format } from 'date-fns';

export default function Admin() {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  if (!isUnlocked) {
    return (
      <div className="min-h-[100dvh] bg-background flex flex-col items-center justify-center p-6 text-foreground font-sans">
        <div className="max-w-md w-full bg-card p-8 rounded-xl border border-border text-center">
          <h1 className="text-3xl font-display font-bold mb-6 text-primary">Admin Access</h1>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === 'nays2024') setIsUnlocked(true);
          }} className="space-y-4">
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background border-border h-12"
            />
            <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
              Unlock
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}

function AdminDashboard() {
  const { data: applications, isLoading } = useListApplications();
  const deleteMutation = useDeleteApplication();
  const queryClient = useQueryClient();

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey() });
        }
      });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-background p-6 md:p-12 text-foreground font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h1 className="text-4xl font-display font-bold text-primary">Wholesale Applications</h1>
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/'}
            className="border-border hover:bg-card"
          >
            Back to Site
          </Button>
        </div>

        {isLoading && <p className="text-muted-foreground text-lg">Loading applications...</p>}

        {!isLoading && (!applications || applications.length === 0) && (
          <div className="bg-card border border-border p-12 rounded-xl text-center">
            <p className="text-muted-foreground text-lg">No wholesale applications found yet.</p>
          </div>
        )}

        {!isLoading && applications && applications.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applications.map((app: any) => (
              <div key={app.id} className="bg-card border border-border p-6 rounded-xl flex flex-col relative transition-colors hover:border-primary/50">
                <button
                  onClick={() => handleDelete(app.id)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors p-2"
                  title="Delete Application"
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-display font-bold mb-1 pr-10">{app.businessName}</h2>
                <p className="text-primary font-medium mb-4">{app.name}</p>
                
                <div className="space-y-3 text-sm text-muted-foreground mb-6 flex-1">
                  <p><strong className="text-foreground font-medium">Email:</strong> {app.email}</p>
                  <p><strong className="text-foreground font-medium">Phone:</strong> {app.phone || 'N/A'}</p>
                  <p><strong className="text-foreground font-medium">Submitted:</strong> {app.createdAt ? format(new Date(app.createdAt), 'MMM d, yyyy h:mm a') : 'Unknown'}</p>
                  <div className="mt-4 p-4 bg-background rounded-md border border-border">
                    <p className="text-foreground whitespace-pre-wrap">{app.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
