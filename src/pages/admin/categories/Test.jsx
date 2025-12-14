export default function Test() {
    return (
       <div className="container mx-auto px-4 py-8 max-w-6xl">
  {/* Header with Create Button */}
  <div className="flex justify-between items-center mb-8">
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        <i className="fas fa-graduation-cap text-blue-600 mr-2" />
        All Courses
      </h1>
      <p className="text-gray-600">Browse and explore our collection of courses</p>
    </div>
    <a href="create-course.html" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
      <i className="fas fa-plus-circle" />
      <span>Create New Course</span>
    </a>
  </div>
  {/* Course Card 1 */}
  <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 mb-6 overflow-hidden">
    <div className="flex flex-col md:flex-row">
      {/* Course Image */}
      <div className="md:w-1/3 relative">
        <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop" alt="Complete Google NotebookLM Course 2025" className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4 flex gap-2">
          <i className="fas fa-book-open text-white text-2xl drop-shadow-lg" />
          <i className="fas fa-bullhorn text-white text-2xl drop-shadow-lg" />
        </div>
        <div className="absolute bottom-4 left-4">
          <i className="fas fa-chart-line text-white text-2xl drop-shadow-lg" />
        </div>
        <div className="absolute bottom-4 right-4">
          <i className="fab fa-youtube text-white text-3xl drop-shadow-lg" />
        </div>
      </div>
      {/* Course Info */}
      <div className="md:w-2/3 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Complete Google NotebookLM Course 2025: Beginner to Pro
          </h2>
          <p className="text-gray-600 mb-3">
            Unlock AI-Powered Research: Practical Guide to Document Analysis &amp; Insights
          </p>
          <p className="text-sm text-gray-700 mb-2">Yash Thakker</p>
          {/* Rating */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-orange-600 font-bold">4.7</span>
            <div className="flex text-orange-500">
              <i className="fas fa-star" />
              <i className="fas fa-star" />
              <i className="fas fa-star" />
              <i className="fas fa-star" />
              <i className="fas fa-star-half-alt" />
            </div>
            <span className="text-gray-600 text-sm">(337)</span>
          </div>
          {/* Course Details */}
          <div className="flex flex-wrap gap-2 text-sm text-gray-600">
            <span>1 total hour</span>
            <span>•</span>
            <span>11 lectures</span>
            <span>•</span>
            <span>All Levels</span>
          </div>
        </div>
        {/* Price */}
        <div className="flex items-center justify-end gap-2 mt-4">
          <span className="text-2xl font-bold text-gray-900">₫279,000</span>
          <span className="text-lg text-gray-400 line-through">₫399,000</span>
        </div>
      </div>
    </div>
  </div>
  
  {/* Pagination */}
  <nav className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 mt-10 text-sm">
    <span className="text-gray-600">Showing 1-7 of 42 courses</span>
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <button className="px-4 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
        <i className="fas fa-chevron-left mr-2 text-xs" />
        Previous
      </button>
      <div className="flex divide-x divide-gray-200 text-gray-700">
        <button className="px-4 py-2 font-semibold bg-blue-50 text-blue-600">1</button>
        <button className="px-4 py-2 hover:bg-gray-50 transition-colors">2</button>
        <button className="px-4 py-2 hover:bg-gray-50 transition-colors">3</button>
        <span className="px-4 py-2 text-gray-400">...</span>
        <button className="px-4 py-2 hover:bg-gray-50 transition-colors">6</button>
      </div>
      <button className="px-4 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
        Next
        <i className="fas fa-chevron-right ml-2 text-xs" />
      </button>
    </div>
  </nav>
</div>


    )
}