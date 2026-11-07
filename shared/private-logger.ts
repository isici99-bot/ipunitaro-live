/**
 * Deliberately discard legacy log arguments, including Error objects.
 * Redaction by key/regex cannot safely recognize free-form tarot/PII text.
 * Do not add payload serialization here or replace the global console.
 */
export function createPrivateLogger(scope: "payments" | "storage" | "reading" | "browser") {
  return {
    log: (..._discarded: unknown[]) => globalThis.console.log(`[${scope}] diagnostic`),
    warn: (..._discarded: unknown[]) => globalThis.console.warn(`[${scope}] warning`),
    error: (..._discarded: unknown[]) => globalThis.console.error(`[${scope}] error`),
  };
}
