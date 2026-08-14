"use client";

import Image from "next/image";

export interface FounderSignatureProps {
  imageRef?: string;
  imageAlt?: string;
  eyebrow?: string;
  paragraphs?: string[];
  closingSalutation?: string;
  signatureName: string;
  signatureTitle: string;
}

export function FounderSignature({
  imageRef,
  imageAlt,
  eyebrow,
  paragraphs = [],
  closingSalutation,
  signatureName,
  signatureTitle,
}: FounderSignatureProps) {
  return (
    <section className="bg-surface-default py-8 md:py-32 px-6">
      <div className="max-w-[900px] mx-auto">
        <div className="flex flex-col md:flex-row gap-[60px] items-start">
          {/* Left Column: Image */}
          <div className="w-[280px] shrink-0 aspect-[3/4] rounded-lg overflow-hidden relative bg-surface-inset mx-auto md:mx-0">
            {imageRef && (
              <Image
                fill
                src={imageRef}
                alt={imageAlt || signatureName}
                className="object-cover object-top"
              />
            )}
          </div>

          {/* Right Column: Text */}
          <div className="pt-2 text-center md:text-left">
            {eyebrow && (
              <span className="text-eyebrow text-[13px] tracking-[0.14em] text-text-primary mb-6 block">
                {eyebrow}
              </span>
            )}

            <div className="mb-6">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`text-[18px] text-text-primary leading-relaxed font-semibold font-display ${i === paragraphs.length - 1 ? "" : "mb-4"}`}
                >
                  {p}
                </p>
              ))}
            </div>

            <div>
              {closingSalutation && (
                <p className="text-[18px] text-text-secondary italic mb-1 font-display">
                  {closingSalutation}
                </p>
              )}
              <p className="text-[18px] text-text-primary font-medium">
                {signatureName}
              </p>
              <p className="text-[14px] text-text-muted">{signatureTitle}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
