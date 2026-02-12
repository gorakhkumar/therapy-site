export default function Testimonials() {
  return (
    <section className="py-24 bg-[#F5EFE7]">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-12">

        <h2 className="text-3xl font-semibold text-[#1F4E5F]">
          What Clients Say
        </h2>

        <div className="space-y-8">

          <blockquote className="bg-[#FAF7F2] p-8 rounded-xl shadow-md border border-[#E5DED6]">
            <p className="text-[#2A2A2A] italic leading-relaxed">
              “Dr. Maya helped me understand my anxiety in a way nothing else did.
              I finally feel calmer and more confident.”
            </p>
            <footer className="mt-4 text-[#1F4E5F] font-semibold">
              — A. Johnson, Santa Monica
            </footer>
          </blockquote>

          <blockquote className="bg-[#FAF7F2] p-8 rounded-xl shadow-md border border-[#E5DED6]">
            <p className="text-[#2A2A2A] italic leading-relaxed">
              “Therapy with Dr. Maya was grounding and practical.
              I learned real tools that changed my life.”
            </p>
            <footer className="mt-4 text-[#1F4E5F] font-semibold">
              — M. Lee, CA
            </footer>
          </blockquote>

        </div>

      </div>
    </section>
  );
}
