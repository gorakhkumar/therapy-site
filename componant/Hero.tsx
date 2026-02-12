export default function Hero() {
  return (
    <section className="min-h-screen bg-[#1F4E5F] flex items-center">
      <div className="max-w-4xl mx-auto px-6 py-24 text-center space-y-10">

        <h1 className="
          text-3xl
          sm:text-4xl
          md:text-5xl
          lg:text-6xl
          font-semibold
          leading-tight
          text-white
        ">
          Anxiety & Trauma Therapy
          <br />
          in Santa Monica, CA
        </h1>

        <p className="
          text-base
          sm:text-lg
          text-white/90
          max-w-2xl
          mx-auto
        ">
          A calm, supportive space to slow down, understand
          your experiences, and build healthier ways of coping.
          Therapy designed for real life.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <button className="
            bg-[#D9A441]
            text-white
            px-8 py-3
            rounded-lg
            font-semibold
            hover:opacity-90
            transition
            shadow-md
          ">
            Schedule Consultation
          </button>

          <button className="
            border border-white
            text-white
            px-8 py-3
            rounded-lg
            font-semibold
            hover:bg-white hover:text-[#1F4E5F]
            transition
          ">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
}
