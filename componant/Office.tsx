import Image from "next/image";

export default function Office() {
  return (
    <section className="py-24 bg-[#F5EFE7]">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-semibold text-center text-[#1F4E5F] mb-10">
          A Calm Space for Healing
        </h2>

        <p className="text-center text-[#2A2A2A] max-w-2xl mx-auto mb-12">
          Sessions take place in a quiet Santa Monica office designed to feel
          safe and grounding. Natural light and a peaceful environment help
          clients settle in and feel at ease.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="relative h-72 rounded-xl overflow-hidden">
            <Image
              src="/office1.jpeg"
              alt="Therapy office interior with natural light"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-72 rounded-xl overflow-hidden">
            <Image
              src="/office2.jpeg"
              alt="Comfortable counseling space"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-72 rounded-xl overflow-hidden">
            <Image
              src="/office1.jpeg"
              alt="Calm and welcoming therapy office"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
