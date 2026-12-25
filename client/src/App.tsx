import { useState } from "react";
import { Switch, Route } from "wouter";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import Ecosystem from "@/pages/Ecosystem";
import Founders from "@/pages/Founders";
import InvestorPortal from "@/pages/InvestorPortal";
import Terms from "@/pages/policies/Terms";
import Privacy from "@/pages/policies/Privacy";
import Overview from "@/pages/Overview";
import PoliciesHub from "@/pages/policies/PoliciesHub";
import BillingPolicy from "@/pages/policies/BillingPolicy";
import SafetyPolicy from "@/pages/policies/SafetyPolicy";
import IntroSequence from "@/components/IntroSequence";

export default function App() {
  const isPoliciesSubdomain =
    typeof window !== "undefined" &&
    (window.location.hostname.startsWith("policies.") ||
      window.location.hostname.includes("policies"));

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window !== "undefined") {
      const isPolicies =
        window.location.hostname.startsWith("policies.") ||
        window.location.hostname.includes("policies");
      if (isPolicies) return false;
    }
    return sessionStorage.getItem("introSeen") !== "true";
  });

  const handleIntroComplete = () => {
    sessionStorage.setItem("introSeen", "true");
    setShowIntro(false);
  };

  return (
    <>
      {showIntro && <IntroSequence onComplete={handleIntroComplete} />}

      <Switch>
        <Route path="/" component={isPoliciesSubdomain ? Overview : Home} />
        <Route path="/apps" component={Products} />
        <Route path="/products" component={Products} />
        <Route path="/ecosystem" component={Ecosystem} />
        <Route path="/founders" component={Founders} />
        <Route path="/investor" component={InvestorPortal} />
        <Route path="/investors" component={InvestorPortal} />
        <Route path="/overview" component={Overview} />
        <Route path="/policies" component={PoliciesHub} />
        <Route path="/policies/billing" component={BillingPolicy} />
        <Route path="/policies/safety" component={SafetyPolicy} />
        <Route path="/terms" component={Terms} />
        <Route path="/privacy" component={Privacy} />
        <Route>404 Page Not Found</Route>
      </Switch>
    </>
  );
}
