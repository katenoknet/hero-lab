import type { Metadata } from "next";

const documentUrl = "/documents/dogovor-oferta-hero-lab-studio.pdf";

export const metadata: Metadata = {
  title: "Договор оферты",
  description: "Договор оферты HERO LAB STUDIO.",
  alternates: {
    canonical: "https://www.herolab.studio/offer"
  }
};

export default function OfferPage() {
  return (
    <section className="bg-white py-20">
      <div className="section-shell max-w-5xl">
        <p className="text-sm font-semibold uppercase text-[#7a62b7]">HERO LAB STUDIO</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-semibold leading-tight text-[#1d122d] sm:text-5xl">
              Договор оферты
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#74677f]">
              Актуальная версия договора оферты размещена в формате PDF.
            </p>
          </div>

          <a
            href={documentUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d122d] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.16)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
          >
            Открыть PDF
          </a>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-[#eeeaf7] bg-[#fbfaff] shadow-[0_24px_90px_rgba(122,98,183,0.12)]">
          <iframe
            title="Договор оферты HERO LAB STUDIO"
            src={documentUrl}
            className="h-[72vh] min-h-[620px] w-full bg-white"
          />
        </div>
      </div>
    </section>
  );
}
