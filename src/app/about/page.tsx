"use client"
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen text-white px-6 md:px-20 py-12 overflow-y-auto h-screen">
      <div className="h-20"></div>
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-400">About Me</h1>
      </div>

      {/* Description */}
      <div className="flex-1 text-center">
        <p className="text-lg leading-relaxed text-gray-300">
          I am a <span className="text-blue-400">Frontend Developer</span> and Mobile App Developer with expertise in React.js and React Native.
          I am passionate about creating modern, user-friendly applications, collaborating with teams, and solving real-world problems with technology.
        </p>
      </div>

      {/* Experience Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-semibold text-blue-400 mb-6">Experience</h2>
        <div className="space-y-6">
          {/* Job 1 */}
          <motion.div
            className="bg-gray-800 p-6 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold">Dattabot</h3>
            <p className="text-gray-400">Mar 2023 - Dec 2024</p>
            <p className="text-gray-300 mt-2">
              Developed and maintained mobile applications using React Native,
              integrated RESTful APIs, and collaborated with designers and
              backend developers to improve user experience.
            </p>
          </motion.div>

          {/* Job 2 */}
          <motion.div
            className="bg-gray-800 p-6 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold">PT Majapahit Teknologi Nusantara (Ericsson)</h3>
            <p className="text-gray-400">Dec 2021 - May 2022</p>
            <p className="text-gray-300 mt-2">
              Maintained responsive web using React.js, integrated RESTful APIs,
              and collaborated with designers and backend developers to enhance
              application performance.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Education Section */}
      <div className="mt-16">
      <h2 className="text-3xl font-semibold text-blue-400 mb-6">Education</h2>
          <div className="space-y-6">
          <motion.div
            className="bg-gray-800 p-6 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
              <h3 className="text-xl font-semibold">Bachelor of Computer Science</h3>
              <p className="text-gray-400">Universitas Indonesia | 2017 - 2021</p>
              <p className="text-gray-300 mt-2">Specialized in software development, web technologies, and mobile applications.</p>
            </motion.div>
          </div>
        </div>

      {/* Skills Section with Water-like Progress Bar */}
      <div className="mt-16">
        <h2 className="text-3xl font-semibold text-blue-400 mb-6">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[{ name: "JavaScript", level: 90 }, { name: "TypeScript", level: 75 }, { name: "React Native", level: 85 }, { name: "React.js", level: 80 }, { name: "Redux", level: 75 },
           { name: "RESTful APIs", level: 80 }, { name: "Flutter", level: 70 }, { name: "Kotlin", level: 70 },
           { name: "Git", level: 80 }, { name: "Figma", level: 80 }, { name: "Python", level: 75 }, { name: "Golang", level: 70 }].map((skill, index) => (
            <div key={index} className="w-full bg-gray-800 p-4 rounded-lg shadow-md">
              <p className="text-gray-300 mb-2">{skill.name}</p>
              <div className="relative w-full h-6 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="absolute h-full bg-blue-500 rounded-full"
                  style={{ width: `${skill.level}%` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                >
                  <div className="absolute w-full h-full bg-blue-300 opacity-50 animate-wave"></div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes wave {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-wave {
          position: absolute;
          top: 0;
          left: 0;
          width: 200%;
          height: 100%;
          background: radial-gradient(circle, rgba(173, 216, 230, 0.6) 20%, transparent 70%);
          animation: wave 3s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default About;
