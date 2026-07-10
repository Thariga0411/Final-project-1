import {
  Code,
  Palette,
  Languages,
  Music,
  Briefcase,
  Cpu
} from "lucide-react";


function SkillCategories(){

const categories=[

{
icon:<Code size={40}/>,
title:"Programming",
description:"Learn coding, web development, and software skills."
},

{
icon:<Palette size={40}/>,
title:"Design",
description:"Explore UI/UX, graphics, and creative design."
},

{
icon:<Languages size={40}/>,
title:"Languages",
description:"Exchange knowledge of different languages."
},

{
icon:<Music size={40}/>,
title:"Music",
description:"Learn instruments, singing, and music production."
},

{
icon:<Briefcase size={40}/>,
title:"Business",
description:"Develop entrepreneurship and professional skills."
},

{
icon:<Cpu size={40}/>,
title:"AI & Machine Learning",
description:"Learn artificial intelligence and modern technologies."
}

];


return(

<section className="bg-gray-50 py-20 px-6">


<div className="max-w-7xl mx-auto">


<h2 className="text-4xl font-bold text-center mb-14">
Explore Skills
</h2>



<div className="grid md:grid-cols-3 gap-8">


{
categories.map((category,index)=>(


<div
key={index}
className="
bg-white
rounded-xl
p-8
shadow-md
text-center
hover:shadow-xl
transition
cursor-pointer
"
>


<div className="text-blue-600 flex justify-center mb-5">

{category.icon}

</div>


<h3 className="text-xl font-semibold mb-3">

{category.title}

</h3>


<p className="text-gray-600">

{category.description}

</p>


</div>


))

}


</div>


</div>


</section>


)

}


export default SkillCategories;