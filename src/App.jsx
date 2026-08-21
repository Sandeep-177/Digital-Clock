import { useEffect, useState } from "react";
import "dseg/css/dseg.css";

const App = () => {
  const [houre, sethoure] = useState();
  const [minutee, setminutee] = useState()
  const [seconde, setseconde] = useState()
    let time= new Date();
  // let hour = time.getHours();
  // let minute = time.getMinutes();
  // let seconds = time.getSeconds();
 useEffect(() => {
  let intervals= setInterval(() => {
    sethoure(time.getHours());
    setminutee(time.getMinutes());
    setseconde(time.getSeconds());
  },1000);
   
 
   return () => {
     clearInterval(intervals)
   }
 })
 

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="h-72 w-2xl bg-amber-800 rounded-2xl text-center relative">
        <div className="absolute w-[90%] h-[80%] bg-amber-300 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl flex justify-center items-center gap-7">
          <div className="clock w-[30%] h-[70%] bg-orange-500 flex justify-center items-center rounded-xl text-8xl">{houre}</div>
          <div className="clock w-[30%] h-[70%] bg-orange-500 flex justify-center items-center rounded-xl text-8xl">{minutee}</div>
          <div className="clock w-[10%] h-[30%] bg-orange-500 flex justify-center items-center absolute bottom-12 right-5 rounded-xl text-2xl">{seconde}</div>
        </div>
      </div>
    </div>
  );
};

export default App;
