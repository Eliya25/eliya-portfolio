import Link from "next/link";
import type { CSSProperties } from "react";

type Owner = "app" | "postgres" | "stripe" | "waiting";

type Span = {
  label: string;
  detail?: string;
  owner: Owner;
  /** Position on the timeline, in percent. Illustrative, not measured. */
  start: number;
  length: number;
};

const ownerNames: Record<Owner, string> = {
  app: "App",
  postgres: "Postgres",
  stripe: "Stripe",
  waiting: "Customer",
};

// The order of operations described in the Atelier case study.
const spans: Span[] = [
  { label: "Checkout", owner: "app", start: 0, length: 100 },
  {
    label: "Lock the product rows",
    detail: "SELECT … FOR UPDATE",
    owner: "postgres",
    start: 3,
    length: 9,
  },
  {
    label: "Re-check and reserve stock",
    detail: "stock − quantity",
    owner: "postgres",
    start: 12,
    length: 9,
  },
  {
    label: "Create the payment page",
    detail: "Checkout Session",
    owner: "stripe",
    start: 21,
    length: 10,
  },
  {
    label: "Customer pays",
    detail: "up to 31 minutes",
    owner: "waiting",
    start: 31,
    length: 44,
  },
  {
    label: "Verify the webhook",
    detail: "signature, event id",
    owner: "app",
    start: 75,
    length: 11,
  },
  {
    label: "Mark the order paid",
    detail: "pending → paid",
    owner: "postgres",
    start: 86,
    length: 14,
  },
];

const legend: Owner[] = ["app", "postgres", "stripe", "waiting"];

export function RequestTrace() {
  return (
    <figure className="trace" aria-labelledby="trace-caption">
      <div className="trace-head" aria-hidden="true">
        <span className="trace-head-dot" />
        <span>trace</span>
        <span className="trace-head-id">POST /checkout</span>
      </div>
      <ol className="trace-spans">
        {spans.map((span, index) => (
          <li
            className="trace-span"
            data-owner={span.owner}
            key={span.label}
            style={
              {
                "--start": `${span.start}%`,
                "--length": `${span.length}%`,
                "--index": index,
              } as CSSProperties
            }
          >
            <span className="trace-label">
              {span.label}
              {span.detail ? (
                <span className="trace-detail">{span.detail}</span>
              ) : null}
            </span>
            <span className="trace-track" aria-hidden="true">
              <span className="trace-bar" />
            </span>
            <span className="trace-owner">{ownerNames[span.owner]}</span>
          </li>
        ))}
      </ol>
      <div className="trace-footer">
        <ul className="trace-legend" aria-label="Who owns each step">
          {legend.map((owner) => (
            <li data-owner={owner} key={owner}>
              {ownerNames[owner]}
            </li>
          ))}
        </ul>
        <figcaption id="trace-caption">
          One checkout in Atelier, my store project, step by step. Not to scale.{" "}
          <Link href="/projects/atelier">Read how it stays correct</Link>
        </figcaption>
      </div>
    </figure>
  );
}
