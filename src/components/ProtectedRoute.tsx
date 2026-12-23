import { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  // This demo has no identity provider. Do not treat a client-side flag as authentication.
  return <>{children}</>;
};

export default ProtectedRoute;
