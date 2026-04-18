import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Bungee Supply Chain — calm logistics software",
  description:
    "Dispatch, billing, and execution in one workspace — built for teams who need clarity when the day gets loud.",
};

export default function Page() {
  return <HomePage />;
}
