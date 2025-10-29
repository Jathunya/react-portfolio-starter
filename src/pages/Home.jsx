import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button.jsx';
import React from 'react';

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* วิดีโอพื้นหลัง */}
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/image/Alive_4K_Motion_Background_Loop.mp4" type="video/mp4" />
      </video>

      {/* ชั้นทับมืดให้อ่านง่าย */}
      <div className="absolute inset-0 bg-black/40" />

      {/* เนื้อหาด้านบนวิดีโอ */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            <span className="block text-white drop-shadow-lg drop-shadow-cyan-400">THUNYALUK LUECHA</span>
          </h1>

          <p className="mt-3 text-xl sm:text-2xl text-white/90 drop-shadow">
            Full-stack Developer
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Link to="/projects">
              <Button variant="secondary" className="font-semibold">
                Projects
              </Button>
            </Link>
            {/* <Link to="https://drive.google.com/file/d/1xfmgnnKPaRLW1Sx21AiO4Y4MVq1DHry9/view?usp=sharing">
              <Button variant="outline" className="font-semibold">
                CV
              </Button>
            </Link> */}
            <a
                href="https://drive.google.com/file/d/1xfmgnnKPaRLW1Sx21AiO4Y4MVq1DHry9/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="font-semibold">
                  CV
                </Button>
              </a>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
