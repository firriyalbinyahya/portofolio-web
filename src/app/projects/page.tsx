"use client";

export default function Projects() {
  return (
    <div className=" text-white min-h-screen flex flex-col items-center px-6">
      <div className="h-20"></div>
      {/* Header */}
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold text-blue-400">My Projects</h1>
      </div>
      <p className="text-gray-400 mt-4 text-lg text-center max-w-2xl">
        {`Here are some of the projects I've worked on. Click on each to learn more.`}
      </p>

      {/* Projects List */}
      <div className="mt-10 mx-20 grid grid-cols-1 md:grid-cols-3 gap-10">
         {/** 
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold">E-Commerce Website</h2>
          <p className="text-gray-400 mt-2">An online store built with Next.js, TypeScript, and Firebase.</p>
          <a
            href="#"
            className="text-blue-400 mt-2 inline-block hover:text-blue-300 transition"
          >
            View Project →
          </a>
        </div> */}

        <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold">Desa Raya</h2>
          <p className="text-gray-400 mt-2">
          DesaRaya Platform is a mobile application was developed using React Native, integrating Google Maps services and Firebase. This application is designed to facilitate
            interaction, collaboration, and as a learning medium among members through various main features.
          </p>
          <a
            href="https://drive.google.com/drive/folders/1fggzmbvzsISdLXf3cHiWQ1BW446VAgNe?usp=sharing"
            className="text-blue-400 mt-2 inline-block hover:text-blue-300 transition"
          >
            View Project →
          </a>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold">GEN Sat Set</h2>
          <p className="text-gray-400 mt-2">
            GEN Sat Set is a mobile application which is a gateway for the latest information about
            figure values, inspirational thoughts, and vision and mission for Gen-Z Indonesia. This
            application was created using React Native.
          </p>
          <a
            href="https://drive.google.com/drive/folders/1cA7G9dXZU90LGyXizT3iwzxfzr9192YB?usp=sharing"
            className="text-blue-400 mt-2 inline-block hover:text-blue-300 transition"
          >
            View Project →
          </a>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold">Jangkar Ganjar</h2>
          <p className="text-gray-400 mt-2">
          Mobile application to facilitate volunteers in coordination, communication, and activity management.
          Equipped with dashboard features, team management, location maps, mission reporting, and activity reporting.
          Built with React Native, Google Maps API  integration.
          </p>
          <a
            href="https://drive.google.com/drive/folders/1_YYuEccYymWhUP4ZyOB8bysMO0X9KE_n?usp=sharing"
            className="text-blue-400 mt-2 inline-block hover:text-blue-300 transition"
          >
            View Project →
          </a>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold">Portfolio Website</h2>
          <p className="text-gray-400 mt-2">My personal portfolio showcasing my skills and projects.</p>
          <a
            href="https://firriyal-portofolio.vercel.app/"
            className="text-blue-400 mt-2 inline-block hover:text-blue-300 transition"
          >
            View Project →
          </a>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold">Todo App</h2>
          <p className="text-gray-400 mt-2">Built a Todo app with Flutter, featuring user authentication, 
            task management (create, edit, delete), and subtask handling. Backend powered by Golang and PostgreSQL, deployed on Railway.</p>
          <a
            href="https://github.com/feriyalbinyahya/todo-app-frontend"
            className="text-blue-400 mt-2 inline-block hover:text-blue-300 transition"
          >
            View Project →
          </a>
        </div>
      </div>
    </div>
  );
}