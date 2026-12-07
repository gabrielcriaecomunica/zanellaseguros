"use client";

import React from "react";
import { FOUNDING_YEAR } from "@/content/empresa";

/**
 * Computes years in market dynamically in the browser so 2026 -> 34 and 2027 -> 35
 * without hardcoded age numbers.
 */
export function AnosEmpresa() {
  const anos = new Date().getFullYear() - FOUNDING_YEAR;
  return <span suppressHydrationWarning>{anos}</span>;
}
