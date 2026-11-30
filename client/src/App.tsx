import { useEffect, useState } from "react";
import { Switch, Route, Router, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/lib/cart";
import { Preloader, Header, CategoryBar, Footer, MobileCartButton } from "@/components/site";
import { CartSheet } from "@/components/shop";
import Home from "@/pages/home";
import OrderPage from "@/pages/order";
import { About, Delivery, Contacts } from "@/pages/info";
import NotFound from "@/pages/not-found";
import type { CategoryId } from "@shared/menu";

function ScrollTop() {
  const [loc] = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [loc]);
  return null;
}

function Shell() {
  const [active, setActive] = useState<CategoryId | null>(null);
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <ScrollTop />
      <Header />
      <CategoryBar active={active} />
      <Switch>
        <Route path="/">{() => <Home onActive={setActive} />}</Route>
        <Route path="/order/:id" component={OrderPage} />
        <Route path="/about" component={About} />
        <Route path="/delivery" component={Delivery} />
        <Route path="/contacts" component={Contacts} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
      <MobileCartButton />
      <CartSheet />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Preloader />
          <Router hook={useHashLocation}>
            <Shell />
          </Router>
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
