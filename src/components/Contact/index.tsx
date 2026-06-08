import Link from "next/link";

const Contact = () => {
  return (
    <section id="contact" className="overflow-hidden py-16 md:py-20 lg:py-28 bg-gray-light dark:bg-bg-color-dark">
      <div className="container">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-5xl">
            How much distance still exists between insight and execution inside your organization?
          </h2>
          <p className="mb-10 text-base text-body-color dark:text-body-color-dark sm:text-lg">
            Let us show you what your existing data looks like when it has a point of view.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="mailto:hello@zclap.com?subject=Navigator Demo Request"
              className="rounded-xs bg-primary px-10 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
            >
              Request a Demo
            </Link>
            <Link
              href="mailto:hello@zclap.com"
              className="inline-block rounded-xs border border-stroke bg-white px-10 py-4 text-base font-semibold text-black duration-300 ease-in-out hover:border-primary hover:text-primary dark:border-strokedark dark:bg-gray-dark dark:text-white dark:hover:border-primary dark:hover:text-primary"
            >
              Talk to Our Team →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
