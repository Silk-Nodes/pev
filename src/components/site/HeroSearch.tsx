"use client";

/**
 * Landing-page search with the "couldn't parse" notice.
 *
 * /go bounces unparseable input back to /?q_error=1&q=<input>. The
 * landing page is cached (ISR), so it cannot read the query string on
 * the server; the notice and the prefilled input are read here, in the
 * browser, instead. The noindex for that error URL is a response header
 * set in next.config.ts.
 */

import { useSearchParams } from "next/navigation";
import SearchBox from "@/components/site/SearchBox";
import { themeA } from "@/components/parallel/theme";

export default function HeroSearch() {
  const params = useSearchParams();
  const queryError = params.get("q_error") === "1" ? (params.get("q") ?? "") : null;

  return (
    <>
      {queryError && (
        <div
          role="alert"
          style={{
            marginTop: 32,
            maxWidth: 640,
            padding: "10px 14px",
            background: `${themeA.status.source}14`,
            border: `1px solid ${themeA.status.source}55`,
            borderRadius: themeA.radius,
            fontFamily: themeA.mono,
            fontSize: 12,
            color: themeA.text,
          }}
        >
          <span style={{ color: themeA.status.sourceText }}>Couldn't parse</span>{" "}
          <span style={{ color: themeA.muted }}>"{queryError}"</span>
          <span style={{ color: themeA.subtle }}>
            {" "}, try a block number, a contract address (0x + 40 hex), or a tx hash (0x + 64 hex).
          </span>
        </div>
      )}
      <SearchBox variant="hero" autoFocus defaultValue={queryError ?? ""} />
    </>
  );
}
