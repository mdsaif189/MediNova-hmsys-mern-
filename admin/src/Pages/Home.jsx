import React from "react";
import Navbar from "../Component/Navbar";
import DashboardPage from "../Component/DashboardPage";

export default function Home() {
  return (
    <div className="min-h-screen  bg-linear-to-bl from-fuchsia-300 via-fuchsia-100 to-purple-500 overflow-y-scroll [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-none]">
      <Navbar />
      <DashboardPage />
    </div>
  );
}



{/* <motion.div className="slide-in"

transition={{duration:0.75,}}
variants={{
  initialState={opaciti:0,clippath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);",
},
animateState={opaciti:0,clippath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);",
},
exit={clippath: "polygon(0% 1%, 0% 100%, 37% 34%, 100% 0%)"},

}}>

</motion.div> */}
  

