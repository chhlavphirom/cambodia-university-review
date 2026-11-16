
"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  name: string;
  shortName: string;
  logo?: string | null;
};

export default function UniversityLogo({
  name,
  shortName,
  logo,
}: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-white p-3">
      {logo && !failed ? (
        <Image
          src={logo}
          alt={`${name} logo`}
          width={96}
          height={96}
          unoptimized
          className="h-full w-full object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="font-black text-blue-950">
          {shortName}
        </span>
      )}
    </div>
  );
}

