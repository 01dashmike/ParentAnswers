"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="py-10 px-4 sm:px-6"
      style={{
        backgroundColor: "var(--color-background-soft)",
        borderTop: "1px solid var(--color-border-light)",
      }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Image
                src="/images/parentanswerslogo.svg"
                alt="ParentAnswers"
                width={36}
                height={36}
                className="h-9 w-9"
              />
              <span
                className="text-lg font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                ParentAnswers
              </span>
            </Link>
            <p
              className="mt-3 text-sm max-w-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              Calm, evidence-informed answers to your parenting questions. 
              Guidance you can trust, without the noise.
            </p>
          </div>

          {/* Content */}
          <div>
            <h3
              className="text-sm font-medium mb-3"
              style={{ color: "var(--color-text)" }}
            >
              Content
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/questions"
                  className="transition-colors link-brand"
                >
                  Questions
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="transition-colors link-brand"
                >
                  Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/topics"
                  className="transition-colors link-brand"
                >
                  Topics
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3
              className="text-sm font-medium mb-3"
              style={{ color: "var(--color-text)" }}
            >
              About
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors link-brand"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors link-brand"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors link-brand"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{
            borderTop: "1px solid var(--color-border-light)",
            color: "var(--color-text-muted)",
          }}
        >
          <p>© {new Date().getFullYear()} ParentAnswers. All rights reserved.</p>
          <p>Made with care for parents everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
