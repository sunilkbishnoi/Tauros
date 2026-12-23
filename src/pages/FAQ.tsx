
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar onCurrencyChange={() => {}} />
      
      <div className="flex-1 container max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-8">Frequently Asked Questions</h1>
        <Separator className="my-6" />
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-medium">What is Tauros?</AccordionTrigger>
            <AccordionContent>
              Tauros is a market dashboard demo for cryptocurrency and stock quotes, news, and a browser-only portfolio.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-medium">How is market data updated?</AccordionTrigger>
            <AccordionContent>
              Cryptocurrency quotes come from CoinGecko. Stock quotes and news are loaded through this site&apos;s market proxy. If a quote cannot be loaded, the app shows an unavailable state instead of invented prices.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-medium">Is Tauros free to use?</AccordionTrigger>
            <AccordionContent>
              This repository is a demo. Paid plans and checkout are not connected to a payment processor.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-medium">How accurate are the AI predictions?</AccordionTrigger>
            <AccordionContent>
              AI analysis is currently unavailable. It needs a server-side setup from the owner and does not run from a browser token.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-5">
            <AccordionTrigger className="text-lg font-medium">Can I track my portfolio on Tauros?</AccordionTrigger>
            <AccordionContent>
              Yes, you can create and track custom portfolios by adding your favorite assets to your watchlist. 
              Premium users can access additional portfolio analytics and performance tracking features.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-6">
            <AccordionTrigger className="text-lg font-medium">How do I get started?</AccordionTrigger>
            <AccordionContent>
              Open Markets to view quotes. Favorites and portfolios are saved in this browser. There is no account sign-in yet.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-7">
            <AccordionTrigger className="text-lg font-medium">Is my data secure?</AccordionTrigger>
            <AccordionContent>
              This demo keeps portfolio data in local storage and does not provide real account security controls. Read the Privacy Policy for the current data flow.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      
      <Footer />
    </div>
  );
};

export default FAQ;
