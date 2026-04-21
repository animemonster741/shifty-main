import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Loader2 } from 'lucide-react';

/**
 * ProtectedRoute guards a route against access-only users.
 * If an access-only user tries to visit any protected route,
 * they are silently redirected to /access-control.
 */
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading, isAccessOnly } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    // Access-only users may only ever be at /access-control
    if (isAuthenticated && isAccessOnly && location.pathname !== '/access-control') {
        return <Navigate to="/access-control" replace />;
    }

    return <>{children}</>;
}
