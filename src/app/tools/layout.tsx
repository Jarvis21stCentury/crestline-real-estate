import type { Metadata } from "next";

/**
 * page.tsx for /tools is a client component (the calculators are all
 * interactive), and a client component can't export `metadata`. This layout
 * exists purely to carry the task 2.2 title tag and description for the route.
 */
export const metadata: Metadata = {
  title: { absolute: "Real Estate Tools & Calculators | The Khan Group" },
  description:
    "Free mortgage, affordability, and rent-versus-buy calculators for Dallas-Fort Worth buyers and sellers. No sign-up, and results update as you type.",
  alternates: { canonical: "/tools" },
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
