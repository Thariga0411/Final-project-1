function Statistics() {
  const stats = [
    {
      number: "5,000+",
      title: "Active Users",
    },
    {
      number: "120+",
      title: "Skills Available",
    },
    {
      number: "3,200+",
      title: "Successful Swaps",
    },
    {
      number: "4.9★",
      title: "Average Rating",
    },
  ];

  return (
    <section className="bg-blue-600 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          {stats.map((stat) => (
            <div key={stat.title}>
              <h2 className="text-4xl font-bold text-white">
                {stat.number}
              </h2>

              <p className="mt-3 text-blue-100 text-lg">
                {stat.title}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Statistics;