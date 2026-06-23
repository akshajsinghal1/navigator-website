import AnimateOnScroll from "@/components/Common/AnimateOnScroll";
import Link from "next/link";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-primary py-20 md:py-28"
    >
      {/* Subtle background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container relative">
        <AnimateOnScroll className="mx-auto max-w-[660px] text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/70">
            Get Started
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Your executives deserve
            <br />
            better than dashboards.
          </h2>
          <p className="mb-10 text-base text-white/75 sm:text-lg">
            See what Navigator does with your own Tableau data — in 20 minutes.
          </p>
          <Link
            href="mailto:hello@navigator.com?subject=Navigator Demo Request"
            className="inline-block rounded-xs bg-white px-10 py-4 text-base font-bold text-primary shadow-sign-up duration-300 ease-in-out hover:bg-white/90"
          >
            Request a Demo
          </Link>
          <p className="mt-5 text-sm text-white/55">
            No commitment required. Works with your existing Tableau environment.
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Contact;
