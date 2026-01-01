"use client";

import { useEffect, useCallback, useState, type FormEventHandler } from "react";

const STORAGE_KEY = "newsletterDismissed";

function shouldShowModal(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "true";
  } catch (error) {
    return true;
  }
}

export default function NewsletterModal() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, "true");
      } catch (error) {
        // ignore storage errors
      }
    }
  }, []);

  useEffect(() => {
    if (!shouldShowModal()) return;

    const timer = window.setTimeout(() => setOpen(true), 8000);

    const handleScroll = () => {
      const scrolled = window.scrollY + window.innerHeight;
      const halfPage = document.body.scrollHeight * 0.6;
      if (scrolled >= halfPage) {
        setOpen(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleManualOpen = () => {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        // ignore storage errors
      }
      setOpen(true);
    };

    window.addEventListener("newsletter:open", handleManualOpen);
    return () => {
      window.removeEventListener("newsletter:open", handleManualOpen);
    };
  }, []);

  if (!open) return null;

  const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    close();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-stone-900/40 px-4 py-10 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 text-stone-400 transition hover:text-stone-600"
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-stone-900">
            Stay informed, stay calm
          </h2>
          <p className="text-stone-600 text-sm">
            Get weekly parenting insights and new answers delivered to your inbox. No spam, just helpful guidance.
          </p>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-stone-700">
              Email address
              <input
                type="email"
                name="email"
                required
                className="input mt-2"
                placeholder="you@example.com"
              />
            </label>
            <button
              type="submit"
              className="btn btn-primary w-full"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-stone-400 text-center">
            Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </div>
  );
}
