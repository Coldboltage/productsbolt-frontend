import Head from "next/head";
import Link from "next/link";
import BreadCrumbs from "@/components/BreadCrumbs";

export default function OutOfBounds() {
  return (
    <div className="relative min-h-dvh overflow-hidden text-slate-100">
      <Head>
        <title>Out of bounds | Cardsbolt</title>
        <meta
          name="description"
          content="That address is not one of the pages Cardsbolt tracks. Head back to the brand list to find the cheapest in-stock TCG boxes."
        />
        <meta property="og:title" content="Out of bounds | Cardsbolt" />
        <meta
          property="og:description"
          content="That address is not one of the pages Cardsbolt tracks."
        />
      </Head>

      <div className="relative mx-auto max-w-6xl pb-24">
        <main className="px-5 pt-10 md:px-8">
          <BreadCrumbs
            breadcrumbElements={[
              {
                link: "",
                text: "Out of bounds",
              },
            ]}
          />

          <section className="grid min-h-[55dvh] content-start">
            <div className="max-w-2xl">
              <p className="mb-5 text-sm font-medium tracking-[0.22em] text-cyan-300 uppercase">
                404 — out of bounds
              </p>
              <h1 className="pb-4 text-3xl font-semibold text-white md:text-4xl">
                We could not find that page
              </h1>
              <p className="mb-4 text-slate-300 md:text-lg">
                That address is not a brand, product or shop that Cardsbolt
                tracks. Usually it is a mistyped link, or one that has moved
                since it was shared.
              </p>
              <p className="mb-10 text-slate-400 md:text-lg">
                Nothing is broken on your side. The brand index below is the
                reliable way back in — every game and brand we compare prices
                for is listed there.
              </p>

              <div className="flex flex-col items-start gap-3 sm:flex-row">
                <Link
                  href="/brand"
                  className="rounded-lg border border-cyan-300/60 bg-slate-900/70 px-5 py-3 font-semibold text-white transition hover:border-cyan-200 hover:bg-slate-900"
                >
                  Browse every brand
                </Link>
                <Link
                  href="/"
                  className="rounded-lg border border-slate-700/80 bg-slate-900/50 px-5 py-3 font-semibold text-slate-100 transition hover:border-cyan-300/60 hover:bg-slate-900/70"
                >
                  Back to the homepage
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
