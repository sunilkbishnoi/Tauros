import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { createBackgroundElements } from "@/components/home/BackgroundElements";
import { useEffect, useState } from "react";

const Login = () => {
  const [animateIcons, setAnimateIcons] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimateIcons(true);
    }, 600);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90 z-0"></div>
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-primary/5 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary/5 to-transparent blur-3xl"></div>
        {animateIcons && createBackgroundElements(25, "login")}
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
            Tauros
          </h1>
          <p className="mt-2 text-muted-foreground">
            AI-Powered Market Insights Platform
          </p>
        </div>

        <Card className="backdrop-blur-lg border border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle>Sign-in is not configured</CardTitle>
            <CardDescription>
              This repository has no identity provider or account backend. Tauros does not ship default passwords, and a browser flag is not treated as authentication.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              Markets, portfolio, favorites, news, and the account screens remain available as a local demo. Portfolio data stays in this browser only.
            </p>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button asChild className="w-full">
              <Link to="/markets">Continue to markets</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/">Back to home</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;
