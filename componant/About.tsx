import Image from "next/image";

export default function About() {
  return (
    <section className="py-24 bg-[#F5EFE7]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <div className="space-y-6 max-w-xl">

          <span className="text-sm tracking-wide uppercase text-[#1F4E5F]/70">
            About
          </span>

          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1F4E5F] leading-tight">
            Anxiety & Trauma Therapist in Santa Monica
          </h2>

          <p className="text-[#2A2A2A] leading-relaxed">
            Dr. Maya Reynolds is a licensed clinical psychologist in
            Santa Monica specializing in anxiety, trauma, and burnout.
            She works with thoughtful adults who often appear
            functional on the outside while feeling overwhelmed
            internally.
          </p>

          <p className="text-[#2A2A2A] leading-relaxed">
            Her approach is warm, collaborative, and grounded in
            evidence-based therapy methods including CBT, EMDR,
            mindfulness, and body-oriented techniques. Sessions
            focus on emotional understanding, nervous system
            regulation, and long-term resilience.
          </p>

        </div>

        {/* Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px] rounded-xl overflow-hidden shadow-lg ring-4 ring-[#D9A441]/20">
            <Image
              src="/maya-reynolds.png"
              alt="Dr. Maya Reynolds – Therapist in Santa Monica"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
}
