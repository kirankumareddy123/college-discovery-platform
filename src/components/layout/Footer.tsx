import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-950">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-black text-white">
                CF
              </div>
              <span>College Finder</span>
            </div>
            <p className="max-w-sm text-sm leading-6 text-gray-600">
              Decision support for students comparing outcomes, affordability, and fit.
            </p>
          </div>

          {[
            { title: "Product", links: [["Browse", "/colleges"], ["Compare", "/compare"], ["Saved", "/saved"]] },
            { title: "Account", links: [["Login", "/auth/login"], ["Sign up", "/auth/signup"]] },
            { title: "Explore", links: [["Top rated", "/colleges?sort=rating-desc"], ["Affordable", "/colleges?sort=fees-asc"]] },
          ].map((group) => (
            <div key={group.title}>
              <h4 className="mb-3 font-semibold text-gray-950">{group.title}</h4>
              <ul className="space-y-2 text-sm">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-gray-600 hover:text-gray-950">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-sm text-gray-600">
          Copyright 2026 College Discovery Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
