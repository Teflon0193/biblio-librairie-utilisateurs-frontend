
"use client";

import { usePathname } from "next/navigation";

import Header from "@/components/Header";
import SubscriberHeader from "@/components/SubscriberHeader";

export default function ConditionalHeader() {
  const pathname = usePathname();

  const isSubscriberSpace =
    pathname === "/abonne" ||
    pathname.startsWith("/abonne/");

  if (isSubscriberSpace) {
    return <SubscriberHeader />;
  }

  return <Header />;
}
