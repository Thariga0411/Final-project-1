function Testimonials() {
  const testimonials = [
    {
      name: "Priya S.",
      skill: "Web Development",
      review:
        "SkillSwap helped me find an amazing mentor. I improved my React skills within weeks!",
    },
    {
      name: "Rahul K.",
      skill: "Python Programming",
      review:
        "Teaching others while learning new skills made the experience fun and rewarding.",
    },
    {
      name: "Aisha M.",
      skill: "UI/UX Design",
      review:
        "The platform is easy to use, and I connected with talented learners from different colleges.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700">
          What Our Learners Say
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Hear from members of our growing SkillSwap community.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((user) => (
            <div
              key={user.name}
              className="bg-white rounded-xl shadow-lg p-6 hover:-translate-y-2 hover:shadow-xl transition duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mx-auto">
                {user.name.charAt(0)}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-center">
                {user.name}
              </h3>

              <p className="text-blue-600 text-center mt-2">
                {user.skill}
              </p>

              <p className="text-gray-600 mt-6 text-center italic">
                "{user.review}"
              </p>

              <div className="text-yellow-500 text-center mt-6 text-xl">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;