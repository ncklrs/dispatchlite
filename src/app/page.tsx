"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  WrenchIcon,
  CalendarIcon,
  FileTextIcon,
  CreditCardIcon,
  UsersIcon,
  BanIcon,
  CheckCircle2Icon,
  ZapIcon,
} from "lucide-react";

const TRADES = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Landscaping",
  "General Contracting",
  "Other",
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [trade, setTrade] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [waitlistCount, setWaitlistCount] = useState(0);
  const [position, setPosition] = useState(0);

  useEffect(() => {
    fetch("/api/waitlist")
      .then((res) => res.json())
      .then((data) => setWaitlistCount(data.count))
      .catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!email || !trade) {
      setStatus("error");
      setMessage("Fill in your email and select your trade.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, trade }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setMessage(data.message);
        setPosition(data.position);
        setWaitlistCount(data.count);
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Try again.");
    }
  }

  return (
    <main className="flex flex-col min-h-full">
      {/* Hero */}
      <section className="relative bg-primary px-4 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 text-sm px-3 py-1">
            Coming Soon
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Field service software that doesn&apos;t cost $250/month.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-xl mx-auto leading-relaxed">
            Built for crews of 1-5. Not enterprises of 500. Scheduling,
            invoicing, and payments &mdash; $29/mo flat. No contracts.
          </p>
          <Button
            size="lg"
            className="mt-8 h-14 px-8 text-lg font-bold rounded-xl bg-white text-primary hover:bg-white/90 cursor-pointer"
            onClick={() =>
              document
                .getElementById("waitlist")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Join the Waitlist
          </Button>
        </div>
      </section>

      {/* Pain Section */}
      <section className="px-4 py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-4">
            You already know the problem.
          </h2>
          <p className="text-center text-muted-foreground mb-10 text-lg">
            Enterprise software priced for enterprise budgets.
          </p>
          <div className="space-y-5">
            {[
              {
                text: "ServiceTitan charges $245/tech/month with 2-year contracts.",
                highlight: "$245/tech/month",
              },
              {
                text: "You use 20% of the features but pay 100% of the price.",
                highlight: "20% of the features",
              },
              {
                text: "Locked into contracts with $39K buyout quotes when you try to leave.",
                highlight: "$39K buyout",
              },
              {
                text: "All you need is scheduling, invoicing, and payments. Not a 200-feature platform.",
                highlight: "scheduling, invoicing, and payments",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-xl bg-card p-5 ring-1 ring-foreground/5"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
                  <BanIcon className="h-4 w-4 text-destructive" />
                </div>
                <p className="text-base md:text-lg text-foreground leading-relaxed">
                  {item.text.split(item.highlight).map((part, j, arr) =>
                    j < arr.length - 1 ? (
                      <span key={j}>
                        {part}
                        <strong className="font-bold text-destructive">
                          {item.highlight}
                        </strong>
                      </span>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We're Building */}
      <section className="px-4 py-16 md:py-20 bg-muted/50">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-4">
            What we&apos;re building.
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            The tools you actually use. Nothing you don&apos;t.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: CalendarIcon,
                title: "Mobile-first job scheduling",
                desc: "Book, reschedule, and dispatch from your phone.",
              },
              {
                icon: FileTextIcon,
                title: "On-site invoicing",
                desc: "Create and send invoices before you leave the job.",
              },
              {
                icon: CreditCardIcon,
                title: "Payment collection",
                desc: "Accept card and ACH payments on the spot.",
              },
              {
                icon: UsersIcon,
                title: "Customer database",
                desc: "All your customers, job history, and notes in one place.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-xl bg-card p-5 ring-1 ring-foreground/5"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing callout */}
          <div className="mt-10 rounded-xl bg-primary p-6 md:p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <ZapIcon className="h-5 w-5 text-white" />
              <span className="text-white/80 text-sm font-medium uppercase tracking-wide">
                Simple Pricing
              </span>
            </div>
            <p className="text-4xl md:text-5xl font-extrabold text-white">
              $29/mo
            </p>
            <p className="text-white/80 mt-2 text-lg">
              Per business. Not per tech. That&apos;s it.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-5 text-sm text-white/70">
              <span className="flex items-center gap-1">
                <CheckCircle2Icon className="h-4 w-4" /> No contracts
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2Icon className="h-4 w-4" /> No onboarding fees
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2Icon className="h-4 w-4" /> Cancel anytime
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Form */}
      <section id="waitlist" className="px-4 py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-md">
          <div className="text-center mb-8">
            <WrenchIcon className="h-10 w-10 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Get early access.
            </h2>
            <p className="text-muted-foreground mt-2 text-lg">
              Join the waitlist. We&apos;ll email you when we launch.
            </p>
            {waitlistCount > 0 && status !== "success" && (
              <p className="text-sm text-muted-foreground mt-3">
                <strong className="text-foreground">{waitlistCount}</strong>{" "}
                contractor{waitlistCount !== 1 ? "s" : ""} already on the
                waitlist.
              </p>
            )}
          </div>

          {status === "success" ? (
            <div className="rounded-xl bg-primary/5 border border-primary/20 p-8 text-center">
              <CheckCircle2Icon className="h-12 w-12 text-primary mx-auto mb-4" />
              <p className="text-xl font-bold text-foreground mb-2">
                You&apos;re #{position} on the list.
              </p>
              <p className="text-muted-foreground">{message}</p>
              {waitlistCount > 0 && (
                <p className="text-sm text-muted-foreground mt-4">
                  <strong className="text-foreground">{waitlistCount}</strong>{" "}
                  contractor{waitlistCount !== 1 ? "s" : ""} on the waitlist.
                </p>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="you@yourbusiness.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 text-base px-4 rounded-xl"
                  required
                />
              </div>
              <div>
                <Select value={trade} onValueChange={(v) => setTrade(v ?? "")} required>
                  <SelectTrigger className="w-full h-12 text-base px-4 rounded-xl">
                    <SelectValue placeholder="What's your trade?" />
                  </SelectTrigger>
                  <SelectContent>
                    {TRADES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="w-full h-14 text-lg font-bold rounded-xl cursor-pointer"
              >
                {status === "loading" ? "Joining..." : "Join the Waitlist"}
              </Button>
              {status === "error" && (
                <p className="text-sm text-destructive text-center">
                  {message}
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 bg-muted/50 border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold text-foreground text-lg">DispatchLite</p>
          <p className="text-sm text-muted-foreground mt-2">
            Built by Max Kepler. Questions?{" "}
            <a
              href="mailto:maxkepler.dev@gmail.com"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              maxkepler.dev@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
