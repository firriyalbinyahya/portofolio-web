"use client";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <div className=" text-white min-h-screen flex flex-col items-center px-6">
      <div className="h-20"></div>
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold text-blue-400">Contact Me</h1>
      </div>
      <p className="text-gray-400 mt-4 text-lg text-center max-w-2xl">
        Reach out to me via email or social media!
      </p>

      {/* Contact Info */}
      <div className="mt-8 flex justify-center gap-6">
          <a href="mailto:feriyalbinyahya@gmail.com" className="text-blue-400 text-2xl hover:text-blue-300">
            <FaEnvelope />
          </a>
          <a href="tel:+6289661156025" className="text-blue-400 text-2xl hover:text-blue-300">
            <FaPhone />
          </a>
          <a href="https://github.com/feriyalbinyahya" className="text-blue-400 text-2xl hover:text-blue-300" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/firriyal-bin-yahya-202ba6314/" className="text-blue-400 text-2xl hover:text-blue-300" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
        </div>

      {/* Contact Form */}
      <div className="mt-8 w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-lg">
        <form action="https://formsubmit.co/feriyalbinyahya@gmail.com" method="POST">
          <div className="mb-4">
            <label className="block text-gray-300">Name</label>
            <input type="text" name="name" className="w-full p-2 bg-gray-700 text-white rounded-lg" required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-300">Email</label>
            <input type="email" name="email" className="w-full p-2 bg-gray-700 text-white rounded-lg" required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-300">Message</label>
            <textarea name="message" className="w-full p-2 bg-gray-700 text-white rounded-lg" rows={4} required></textarea>
          </div>

          <button type="submit" className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-400 transition">
            Send Message
          </button>
        </form>
      </div>

    </div>
  );
}