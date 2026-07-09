import Image from "next/image";
import { VisuallyHidden } from "@/components/VisuallyHidden";

/**
 * Full graphic hero — image includes its own headline and copy.
 * Sits below the header (not under it) so nothing is cropped off.
 */
export function GetInvolvedHero() {
  return (
    <section className="bg-footer">
      <VisuallyHidden as="h1">Get Involved</VisuallyHidden>
      <Image
        src="/images/get-involved-1.png"
        alt="Take the Next Step — Join Lazarus Project Ministries in raising young men of courage, discipline, faith, and integrity"
        width={1500}
        height={1000}
        priority
        className="h-auto w-full"
        sizes="100vw"
      />
    </section>
  );
}
