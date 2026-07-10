import {
  Brain,
  BookOpen,
  Star,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";


function WhyChoose() {

  const features = [
    {
      icon: <Brain size={40}/>,
      title: "AI Skill Matching",
      description:
        "Our intelligent system connects learners with the right mentors based on skills and interests.",
    },

    {
      icon: <BookOpen size={40}/>,
      title: "Personalized Learning",
      description:
        "Discover learning paths designed according to your goals and skill level.",
    },

    {
      icon: <Star size={40}/>,
      title: "Trusted Community",
      description:
        "Ratings and reviews help users find reliable skill partners.",
    },

    {
      icon: <MessageCircle size={40}/>,
      title: "Real-Time Collaboration",
      description:
        "Communicate, share knowledge, and learn together seamlessly.",
    },

    {
      icon: <ShieldCheck size={40}/>,
      title: "Safe Platform",
      description:
        "AI-powered monitoring helps maintain a secure learning environment.",
    },

    {
      icon: <TrendingUp size={40}/>,
      title: "Track Your Growth",
      description:
        "Monitor your progress and build your skill portfolio.",
    },
  ];


  return (

    <section className="py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose SkillSwap?
        </h2>


        <div className="grid md:grid-cols-3 gap-8">

          {
            features.map((feature,index)=>(

              <div
                key={index}
                className="
                bg-white
                rounded-xl
                shadow-md
                p-8
                hover:shadow-xl
                transition
                "
              >

                <div className="text-blue-600 mb-5">
                  {feature.icon}
                </div>


                <h3 className="text-xl font-semibold mb-3">
                  {feature.title}
                </h3>


                <p className="text-gray-600">
                  {feature.description}
                </p>


              </div>

            ))
          }

        </div>

      </div>

    </section>

  );

}


export default WhyChoose;