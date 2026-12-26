import type { Metadata } from "next";

import { ErrorPage404 } from "@/components/sections/ErrorPage404";

export const metadata: Metadata = {
  title: "Error 404",
  description:
    "The page you are looking for no longer exists. Return to the PARCO Engineers homepage.",
};

export default function Error404Page() {
  return <ErrorPage404 />;
}
