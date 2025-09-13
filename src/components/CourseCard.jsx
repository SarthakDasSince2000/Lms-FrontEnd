// CourseCard.jsx
export default function CourseCard({ title, description, image, price }) {
  return (
    <div
      className="group bg-white rounded-lg shadow-md overflow-hidden 
                 hover:shadow-xl transform hover:scale-105 
                 transition-transform duration-500 ease-in-out"
    >
      {/* Course Image */}
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      {/* Course Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-600 mt-2">{description}</p>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          {/* View Course */}
          <button
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg 
                       hover:bg-indigo-800 transition duration-300"
          >
            View Course
          </button>

          {/* Purchase with Smooth Expand + Price Reveal */}
          <button
            className="bg-indigo-600 text-white rounded-lg 
                       hover:bg-indigo-800 transition-all duration-500 ease-in-out 
                       flex items-center overflow-hidden px-4 py-2"
          >
            <span className="transition-all duration-500">Buy</span>
            <span
              className="max-w-0 opacity-0 overflow-hidden 
                         group-hover:max-w-[100px] group-hover:opacity-100 
                         transition-all duration-500 ease-in-out ml-2"
            >
              ${price}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
