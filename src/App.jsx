import { useEffect, useState } from "react";
import "dseg/css/dseg.css";

const App = () => {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);
  const [pressed, setPressed] = useState(false);

  let hour = time.getHours();
  let minute = time.getMinutes();
  let seconds = time.getSeconds();

  let hourFormat = hour >= 12 ? "PM" : "AM";

  const hours = is24Hour
      ? hour % 12 || 12
      : hour ;
  
  let formathour = String(hours).padStart(2, "0");
  let formatminute = String(minute).padStart(2, "0");
  let formatseconds = String(seconds).padStart(2, "0");


  function btnCLick(){
    setIs24Hour(prev=>!prev);
  }

  useEffect(() => {
    let intervals = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervals);
    };
  },[]);

  return (
    <div className="relative w-screen h-screen flex justify-center items-center">
      <div className="relative w-fit h-fit flex justify-center items-center">
      <button onClick={btnCLick} onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)} className={`buttonnUI transition-transform duration-100 ${pressed ? "translate-y-1" : "translate-y-0"} h-6 w-32 bg-black absolute border-8 border-l-[#454242] border-t-[#454242] rounded-t-lg rounded-b-sm -top-12 right-48 z-9`} ></button>
      <div className="absolute h-72 w-2xl bg-orange-200 rounded-[120px] -top-11"></div>
      <div className="h-72 w-2xl bg-amber-800 rounded-[60px] text-center relative">
        <div className="absolute w-[90%] h-[80%] bg-amber-300 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[40px] flex justify-center items-center gap-7">
          <div className="periods w-[10%] h-[20%] bg-orange-500 flex justify-center items-center absolute top-12 left-5 rounded-xl text-2xl">
            {hourFormat}
          </div>
          <div className="clock w-[30%] h-[70%] bg-orange-500 flex justify-center items-center rounded-xl text-8xl">
            {formathour}
          </div>
          <div className="clock w-[30%] h-[70%] bg-orange-500 flex justify-center items-center rounded-xl text-8xl">
            {formatminute}
          </div>
          <div className="clock w-[10%] h-[30%] bg-orange-500 flex justify-center items-center absolute bottom-12 right-5 rounded-xl text-2xl">
            {formatseconds}
          </div>
        </div>
      </div>
      <div className="h-20 w-xs bg-amber-950 absolute -bottom-12 z-[-1] rounded-b-2xl"></div>
      </div>
    </div>
  );
};

export default App;
