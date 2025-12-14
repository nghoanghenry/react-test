import { useLoaderData, useSearchParams, Link } from "react-router";
import { useState } from "react";
import { deleteCourse } from "../../../services/course.service.js";

function buildPages(current, total) {
  const pages = [];

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  pages.push(1);

  if (current > 4) {
    pages.push("...");
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 3) {
    pages.push("...");
  }

  pages.push(total);

  return pages;
}

const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Bạn có chắc chắn muốn xóa khóa học này?"
  );
  if (!confirmDelete) return;

  try {
    await deleteCourse(id);
    alert("Xóa thành công!");
    window.location.reload(); // hoặc refetch data
  } catch (error) {
    console.error(error);
    alert("Xóa thất bại!");
  }
};

export default function ListCategories() {
  const { courses } = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();
  const pagination = courses.data.pagination;
  const [selectedDeleteId, setSelectedDeleteId] = useState(null);
  console.log(courses.data);
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header with Create Button */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <i className="fas fa-graduation-cap text-blue-600 mr-2" />
            All Courses
          </h1>
          <p className="text-gray-600">
            Browse and explore our collection of courses
          </p>
        </div>
        <Link
          to="/admin/categories/add"
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          <i className="fas fa-plus-circle" />
          <span>Create New Course</span>
        </Link>
      </div>
      {/* Course Card 1 */}
      {courses.data.courses.map((course) => (
        <div
          key={course.course_id}
          className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 mb-6 overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            {/* Course Image */}
            <div className="md:w-1/3 relative">
              <img
                src={course.image_url}
                alt={course.title}
                className="w-full h-full object-cover"
              />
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
                  {course.title}
                </h2>
                <p className="text-gray-600 mb-3">{course.description}</p>
                <p className="text-sm text-gray-700 mb-2">
                  {course.instructor}
                </p>
                {/* Rating */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-orange-600 font-bold">
                    {course.rating}
                  </span>
                  <div className="flex text-orange-500">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star-half-alt" />
                  </div>
                  <span className="text-gray-600 text-sm">
                    ({course.total_reviews})
                  </span>
                </div>
                {/* Course Details */}
                <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                  <span>{course.total_hours}</span>
                  <span>•</span>
                  <span>{course.total_lectures} lectures</span>
                  <span>•</span>
                  <span>{course.level_name}</span>
                </div>
              </div>
              {/* Price */}
              <div className="flex items-center justify-end gap-2 mt-4">
                <span className="text-2xl font-bold text-gray-900">
                  ₫{course.current_price}
                </span>
                <span className="text-lg text-gray-400 line-through">
                  ₫{course.original_price}
                </span>
              </div>

              <button
                //   onClick={deleteCourse(course.course_id)}
                className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                <Link
                  to={`/admin/categories/edit/${course.course_id}`}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                >
                  <i className="fas fa-edit mr-1" />
                  Sửa
                </Link>
              </button>

              <button
                onClick={() => handleDelete(course.course_id)}
                className="px-4 py-2 text-sm rounded-md bg-red-600 text-white hover:bg-red-700 transition inline-flex items-center"
              >
                <i className="fas fa-trash mr-1" />
                Xóa
              </button>
            </div>
          </div>
        </div>
      ))}
      {/* Pagination */}
      <nav className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 mt-10 text-sm">
        <span className="text-gray-600">
          Showing {courses.data.pagination.current_page}-
          {courses.data.pagination.per_page} of{" "}
          {courses.data.pagination.total_courses} courses
        </span>
        <div className="inline-flex items-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          <button
            disabled={!pagination.has_previous}
            onClick={() =>
              setSearchParams({ page: pagination.current_page - 1 })
            }
            className="px-4 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors"
          >
            <i className="fas fa-chevron-left mr-2 text-xs" />
            Previous
          </button>
          {buildPages(pagination.current_page, pagination.total_pages).map(
            (page, index) =>
              page === "..." ? (
                <span key={`dots-${index}`} className="px-4 py-2 text-gray-400">
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => setSearchParams({ page })}
                  className={`px-4 py-2 ${
                    page === pagination.current_page
                      ? "bg-blue-50 text-blue-600 font-semibold"
                      : "hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              )
          )}

          <button
            disabled={!pagination.has_next}
            onClick={() =>
              setSearchParams({ page: pagination.current_page + 1 })
            }
            className="px-4 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors"
          >
            Next
            <i className="fas fa-chevron-right ml-2 text-xs" />
          </button>
        </div>
      </nav>
    </div>
  );
}
