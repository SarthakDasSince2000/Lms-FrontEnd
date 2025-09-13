// Welcome.jsx
import CourseCard from "../components/CourseCard";
import reactImg from "../assets/courses/react.jpg";
import tailwindImg from "../assets/courses/tailwindcss.png";
import JavaScriptImg from "../assets/courses/javascript.jpg";

export default function Welcome() {
  const courses = [
    {
      title: "React Basics",
      description: "Learn the fundamentals of React, JSX, and components.",
      image: reactImg,
      price: 179,
    },
    {
      title: "Tailwind CSS Mastery",
      description: "Style your apps quickly using Tailwind's utility classes.",
      image: tailwindImg,
      price: 59,
    },
    {
      title: "JavaScript Essentials",
      description: "Understand core JavaScript concepts for web development.",
      image: JavaScriptImg,
      price: 79,
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section with animated gradient + floating shapes */}
      <section
        className="relative text-center py-20 text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(-45deg, #6366f1, #a855f7, #3b82f6, #9333ea)",
          backgroundSize: "400% 400%",
          animation: "gradientMove 15s ease infinite",
        }}
      >
        {/* Floating glowing shapes */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

        {/* Hero Content */}
        <h1 className="relative text-4xl md:text-5xl font-bold z-10">
          Welcome to Our LMS
        </h1>
        <p className="relative mt-4 text-lg max-w-2xl mx-auto z-10">
          Learn from the best courses, anytime, anywhere.
        </p>
      </section>

      {/* Courses Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Featured Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <CourseCard key={idx} {...course} />
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Why Choose Our LMS?
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-lg shadow hover:shadow-md transition">
              <h3 className="font-semibold text-indigo-600">
                Flexible Learning
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Study anytime, anywhere at your own pace.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow hover:shadow-md transition">
              <h3 className="font-semibold text-indigo-600">
                Expert Instructors
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Learn from professionals with real-world experience.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow hover:shadow-md transition">
              <h3 className="font-semibold text-indigo-600">Certificates</h3>
              <p className="mt-2 text-sm text-gray-600">
                Earn certificates to showcase your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            What Our Students Say
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow hover:shadow-md transition">
              <p className="italic text-gray-600">
                "This LMS helped me land my first job as a developer!"
              </p>
              <h3 className="mt-4 font-semibold text-indigo-600">– Alex</h3>
            </div>
            <div className="p-6 bg-white rounded-lg shadow hover:shadow-md transition">
              <p className="italic text-gray-600">
                "The courses are well structured and easy to follow."
              </p>
              <h3 className="mt-4 font-semibold text-indigo-600">– Priya</h3>
            </div>
            <div className="p-6 bg-white rounded-lg shadow hover:shadow-md transition">
              <p className="italic text-gray-600">
                "Flexible learning at its best! I could learn while working."
              </p>
              <h3 className="mt-4 font-semibold text-indigo-600">– John</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section
        className="relative text-center py-20 text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(-45deg, #6366f1, #a855f7, #3b82f6, #9333ea)",
          backgroundSize: "400% 400%",
          animation: "gradientMove 15s ease infinite",
        }}
      >
        {/* Floating glowing shapes */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

        {/* Content */}
        <h2 className="relative text-3xl md:text-4xl font-bold mb-4 z-10">
          Ready to Start Your Learning Journey?
        </h2>
        <p className="relative mb-6 text-lg z-10">
          Join thousands of learners today and upgrade your skills.
        </p>

        {/* Get Started Button (triggers Signup Modal) */}
        <button
          onClick={() => {
            const signupEvent = new CustomEvent("open-signup");
            window.dispatchEvent(signupEvent);
          }}
          className="relative px-8 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-lg 
                     hover:bg-yellow-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-200 
                     focus:ring-offset-2 transition z-10"
        >
          Get Started
        </button>
      </section>
    </div>
  );
}
