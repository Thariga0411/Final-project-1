function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Your Profile",
      description:
        "Tell the community about the skills you have and the skills you want to learn."
    },
    {
      number: "02",
      title: "Find Skill Partners",
      description:
        "Browse through verified users and discover people with complementary skills."
    },
    {
      number: "03",
      title: "Start Learning",
      description:
        "Schedule sessions, chat, and exchange knowledge with your learning partner."
    },
    {
      number: "04",
      title: "Grow Together",
      description:
        "Earn reviews, build your reputation, and continue learning new skills."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          How SkillSwap Works
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Four simple steps to start your learning journey.
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-16">

          {steps.map((step) => (
            <div
              key={step.number}
              className="text-center bg-gray-50 rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
                {step.number}
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-4 text-gray-600 text-sm">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;