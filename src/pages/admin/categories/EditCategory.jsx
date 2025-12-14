import { useEffect, useRef } from "react";
import { Form, useActionData, Link, useLoaderData } from "react-router";

export default function EditCategory() {
  const { course } = useLoaderData();
  const formRef = useRef(null);
  const actionData = useActionData();
  console.log(course);
  useEffect(
    function () {
      if (actionData && formRef.current) {
        formRef.current.reset();
      }
    },
    [actionData]
  );

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <i className="fas fa-plus-circle text-blue-600 mr-2" />
            Create New Course
          </h1>
          <p className="text-gray-600">
            Fill in the information below to create a new course
          </p>
        </div>
        {/* Form */}
        <Form
          id="courseForm"
          className="bg-white rounded-lg shadow-md p-8"
          method="post"
          ref={formRef}
        >
          {/* Course Title */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Course Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={course.data.title}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g. Complete Python Programming Masterclass 2025"
              required
            />
          </div>
          {/* Course Description */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Course Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              defaultValue={course.data.description}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe what students will learn in this course..."
              required
            />
            <p className="text-sm text-gray-500 mt-1">Minimum 50 characters</p>
          </div>
          {/* Image URL */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Course Image URL <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              id="imageUrl"
              name="image_url"
              defaultValue={course.data.image_url}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com/course-image.jpg"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              Enter a valid image URL
            </p>
          </div>
          {/* Instructor */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Instructor <span className="text-red-500">*</span>
            </label>
            <select
              id="instructorId"
              name="instructor_id"
              defaultValue={course.data.instructor_id}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value>-- Select Instructor --</option>
              <option value={1}>Yash Thakker</option>
              <option value={2}>Scott Duffy (1,000,000+ Students)</option>
              <option value={3}>Tracey Barron</option>
              <option value={4}>DFA Course Academy</option>
              <option value={5}>Gopaluni Sai Karthik</option>
              <option value={6}>Anton Voroniuk</option>
              <option value={7}>Start-Tech Academy</option>
            </select>
          </div>
          {/* Two Columns: Rating & Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Rating */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Rating <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="rating"
                name="rating"
                defaultValue={course.data.rating}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="4.5"
                required
              />
              <p className="text-sm text-gray-500 mt-1">From 0.0 to 5.0</p>
            </div>
            {/* Total Reviews */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Total Reviews <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="totalReviews"
                name="total_reviews"
                defaultValue={course.data.total_reviews}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={150}
                required
              />
            </div>
          </div>
          {/* Two Columns: Hours & Lectures */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Total Hours */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Total Hours <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="totalHours"
                name="total_hours"
                defaultValue={course.data.total_hours}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="10.5"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Course duration in hours
              </p>
            </div>
            {/* Total Lectures */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Total Lectures <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="totalLectures"
                name="total_lectures"
                defaultValue={course.data.total_lectures}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={45}
                required
              />
            </div>
          </div>
          {/* Course Level */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Course Level <span className="text-red-500">*</span>
            </label>
            <select
              id="level"
              name="level_id"
              defaultValue={course.data.level_id}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value>-- Select Level --</option>
              <option value={1}>Beginner</option>
              <option value={2}>Intermediate</option>
              <option value={3}>Advanced</option>
              <option value={4}>All Levels</option>
            </select>
          </div>
          {/* Two Columns: Current Price & Original Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Current Price */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Current Price (VND) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                  ₫
                </span>
                <input
                  type="text"
                  id="currentPrice"
                  name="current_price"
                  defaultValue={course.data.current_price}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={279000}
                  required
                />
              </div>
            </div>
            {/* Original Price */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Original Price (VND) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                  ₫
                </span>
                <input
                  type="text"
                  id="originalPrice"
                  name="original_price"
                  defaultValue={course.data.original_price}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={399000}
                  required
                />
              </div>
            </div>
          </div>
          {/* Bestseller Checkbox */}
          <div className="mb-8">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                id="isBestseller"
                name="is_bestseller"
                defaultChecked={course.data.is_bestseller}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="ml-3 text-gray-700 font-semibold">
                <i className="fas fa-crown text-yellow-500 mr-1" />
                Mark as Bestseller
              </span>
            </label>
          </div>
          {/* Divider */}
          <hr className="my-8 border-gray-200" />
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <Link
              to={`/admin/categories`}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <i className="fas fa-arrow-left mr-2" />
              Back
            </Link>

            <button
              type="reset"
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              <i className="fas fa-redo mr-2" />
              Reset Form
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
            >
              <i className="fas fa-save mr-2" />
              Create Course
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}
