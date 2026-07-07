function PopularSkills() {
  const skills = [
    "Artificial Intelligence",
    "Web Development",
    "UI/UX Design",
    "Photography",
    "Graphic Design",
    "Python",
    "Public Speaking",
    "Music",
    "Video Editing",
    "Machine Learning",
    "Cyber Security",
    "Digital Marketing"
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Popular Skills
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Explore trending skills shared by our growing community.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-12">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white px-6 py-3 rounded-full shadow hover:bg-blue-600 hover:text-white transition duration-300 cursor-pointer"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PopularSkills;