import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Separator } from "@/components/ui/separator";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar onCurrencyChange={() => {}} />

      <div className="flex-1 container max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-3">Privacy Policy</h1>
        <p className="text-muted-foreground text-center mb-8">
          Last updated: 23 December 2026
        </p>
        <Separator className="my-6" />

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. What this demo stores</h2>
            <p className="text-muted-foreground">
              Tauros currently stores theme, favorites, currency, and portfolio data in this browser&apos;s local storage. There is no account backend, payment processor, or identity provider in this repository.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-4">2. Third-party requests</h2>
            <p className="text-muted-foreground mb-4">
              The browser or this site&apos;s market proxy may request public data from:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>CoinGecko, for cryptocurrency quotes</li>
              <li>Yahoo Finance, through the site&apos;s market proxy, for stock quotes</li>
              <li>CoinDesk RSS, through the site&apos;s market proxy, for news headlines</li>
              <li>TradingView, for embedded charts</li>
              <li>Unsplash and other image hosts used by demo artwork</li>
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-4">3. What this demo does not collect</h2>
            <p className="text-muted-foreground">
              This demo does not collect payment card details, account passwords, or telephone numbers. Contact and payment forms do not send data to a backend.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-4">4. AI analysis</h2>
            <p className="text-muted-foreground">
              AI analysis is disabled until the owner configures a server-side setup. The app does not send analysis prompts from the browser with a public token.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-4">5. Contact</h2>
            <p className="text-muted-foreground">
              A public privacy contact has not been configured by the owner.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
