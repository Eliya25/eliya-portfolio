import Image from "next/image";

import { profile } from "@/lib/profile";

/**
 * The portrait in the home hero: a photo on a glowing disc, with a small
 * code card beside it. Until profile.photo is set, a monogram fills the same
 * disc, so adding the photo changes nothing else.
 */
export function HeroPortrait() {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <div className="portrait-stage">
      <div className="portrait-dots" aria-hidden="true" />
      <div className="portrait-disc">
        {profile.photo ? (
          <Image
            className="portrait-photo"
            src={profile.photo.src}
            width={profile.photo.width}
            height={profile.photo.height}
            alt={`Portrait of ${profile.name}`}
            sizes="(max-width: 64rem) 18rem, 26rem"
            priority
          />
        ) : (
          <span className="portrait-monogram" aria-hidden="true">
            {initials}
          </span>
        )}
      </div>
      <pre className="code-card" aria-hidden="true">
        <span className="code-card-bar">
          <span className="code-card-dot" />
          engineer.ts
        </span>
        <code>
          <span className="tok-key">const</span> eliya = {"{\n"}
          {"  "}role: <span className="tok-str">&quot;backend&quot;</span>,
          {"\n  "}leads: <span className="tok-key">true</span>,{"\n  "}
          cares: [<span className="tok-str">&quot;correctness&quot;</span>,
          {"\n          "}
          <span className="tok-str">&quot;clarity&quot;</span>],{"\n"}
          {"};"}
        </code>
      </pre>
    </div>
  );
}
