import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard.jsx'
import { Button } from '../components/ui/button.jsx'
import { useState, useEffect } from "react";

export default function Home(){
  const fullText = "Hi I'm THUNYALUK LUECHA"; // 👈 ข้อความที่ต้องการให้พิมพ์
    const [text, setText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, index + 1)); // เพิ่มทีละตัว
      index++;
      if (index === fullText.length) clearInterval(timer); // หยุดเมื่อครบทุกตัว
    }, 100); // ความเร็วพิมพ์ (ms)
    return () => clearInterval(timer);
  }, []);
  return (
      <div className="flex flex-col mt-50 ml-20 h-screen  text-white">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
        {text}
        {/* เส้นเคอร์เซอร์กระพริบ */}
        <span className="border-r-2 border-amber-300 animate-pulse ml-1" />
      </h1>
      <p className="mt-4 text-gray-400 text-lg"></p>
    </div>

  
  )
}
