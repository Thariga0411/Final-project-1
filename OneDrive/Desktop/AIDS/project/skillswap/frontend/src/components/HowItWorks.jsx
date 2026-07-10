import { UserPlus, Repeat, Trophy } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      icon: <UserPlus size={40} />,
      title: "Create Your Profile",
      description:
        "Showcase the skills you can teach and the skills you want to learn.",
    },
    {
      icon: <Repeat size={40} />,
      title: "Exchange Skills",
      description:
        "Connect with learners and mentors through AI-powered matching.",
    },
    {
      icon: <Trophy size={40} />,
      title: "Grow Together",
      description:
        "Earn ratings, build trust, and become part of an amazing learning community.",
    },
  ];

  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-14">
          How SkillSwap Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition"
            >
              <div className="text-blue-600 flex justify-center mb-5">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {step.title}
              </h3>

              <p className="text-gray-600">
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