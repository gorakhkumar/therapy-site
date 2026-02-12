export default function Services() {
  return (
    <section className="py-24 bg-[#F5EFE7]">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="
          text-3xl
          sm:text-4xl
          font-semibold
          text-center
          text-[#1F4E5F]
          mb-16
        ">
          Therapy Services
        </h2>

        <div className="
          grid gap-10
          sm:grid-cols-2
          lg:grid-cols-3
        ">

          {[
            {
              title: "Anxiety Therapy",
              text: "Support for constant worry, panic, and overthinking. Learn tools to calm your nervous system and feel steady again."
            },
            {
              title: "Trauma Therapy",
              text: "Gentle, paced trauma work using EMDR and body-based techniques that build safety and emotional regulation."
            },
            {
              title: "Burnout & Perfectionism",
              text: "Therapy for high-achievers feeling exhausted and pressured after years of pushing through stress."
            }
          ].map((service, i) => (

            <div
              key={i}
              className="
                bg-[#FAF7F2]
                p-10
                rounded-2xl
                shadow-md
                hover:-translate-y-2
                hover:shadow-xl
                transition duration-300
                space-y-5
                border border-[#E5DED6]
              "
            >
              <h3 className="text-xl font-semibold text-[#1F4E5F]">
                {service.title}
              </h3>

              <p className="text-[#2A2A2A] leading-relaxed">
                {service.text}
              </p>
            </div>

          ))}

        </div>
      </div>
    </section>
  );
}
