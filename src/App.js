import { use, useState } from "react";
import { useEffect } from "react";

import { useRef }  from "react";

const OPTGeneratorApp = () => {
  const [time, setTime] = useState(0);
  const [clicked, setClicked] = useState(false);
  const [password, setPassword] = useState("Click on 'Generate OTP' button to generate OTP Password")

  const otpPass = () => {
    const pass = Math.floor(Math.random() * 900000) + 100000;
    setPassword(pass);
  }

  useEffect(() => {
    if (time === 0) return;

    const timeoutId = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timeoutId);
  }, [time]);

  const handleClick = () => {
    setClicked(true);
    setTime(30);
    otpPass();
  }

  return (
    <div className="container relative top-[50px]">
      <h1 className="text-center text-[2rem] font-bold text-[#061f45]">OTP Generator App</h1>
      <h2 id="otp-password" className="text-center text-[1.7rem] font-bold text-[#061f45]">{password}</h2>
      <p id="otp-timer" className="text-center text-[1.6rem] font-bold text-[#061f45]">
        {
          clicked ? (time > 0 ? `OTP Expires in: ${time} seconds!` : `OTP Expired! Press 'Generate OTP' to generate a new OTP Password!`) : ""
        }
      </p>
      <div className="text-center relative top-[30px]">
     <button
  onClick={handleClick}
  disabled={time > 0}
  className="w-[120px] p-[8px] rounded-[10px] text-white bg-[#061f45]
             disabled:opacity-50 disabled:cursor-not-allowed"
>
  Generate OTP
</button>

      </div>
    </div>
  )
}

export default function App() {
  return (
    <OPTGeneratorApp />
  )
}