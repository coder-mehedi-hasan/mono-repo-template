"use client";

import { ReactNode } from "react";
import { ConvexProvider, createConvexClient } from "@repo/convex/client"

const convex = createConvexClient(process.env.NEXT_PUBLIC_CONVEX_URL ?? "");

export function ConvexClientProvider({ children }: { children: ReactNode }) {
    return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}