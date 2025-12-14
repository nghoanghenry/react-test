import { createBrowserRouter } from "react-router";
import App from "../App.jsx";
import AdminLayout from "../pages/admin/AdminLayout.jsx";
import ListCategories from "../pages/admin/categories/ListCategories.jsx";
import * as CourseService from "../services/course.service.js";
import AddCategory from "../pages/admin/categories/AddCategory.jsx";
import Test from "../pages/admin/categories/Test.jsx";
import EditCategory from "../pages/admin/categories/EditCategory.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <h1 class="text-3xl font-bold underline">Hello world!</h1>,
  },
  {
    path: "/app",
    element: <App />,
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        path: "categories",
        loader: async ({ request }) => {
          const url = new URL(request.url);
          const page = Number(url.searchParams.get("page")) || 1;
          console.log("Loader url:", url);
          return {
            courses: await CourseService.getCourses(page),
          };
        },
        action: async ({ request }) => {
          const formData = await request.formData();
          const data = Object.fromEntries(formData.entries());
          const res = await CourseService.deleteCourse(data.courses_id);
          return res;
        },
        element: <ListCategories />,
      },
      {
        path: "categories/add",
        element: <AddCategory />,
        action: async ({ request }) => {
          const formData = await request.formData();
          const data = Object.fromEntries(formData.entries());
          console.log("DATA SENT TO API:", data); // 👈 THÊM DÒNG NÀY

          data.rating = Number(data.rating);
          data.level_id = Number(data.level_id);
          data.instructor_id = Number(data.instructor_id);
          data.total_reviews = Number(data.total_reviews);
          data.total_hours = Number(data.total_hours);
          data.total_lectures = Number(data.total_lectures);
          data.current_price = Number(data.current_price);
          data.original_price = Number(data.original_price);
          data.is_bestseller = data.is_bestseller === "1";

          const res = await CourseService.createCourse(data);
          return res;
        },
      },
      {
        path: "categories/edit/:id",
        loader: async ({ params }) => {
          const id = params.id;
          return { course: await CourseService.getCourseById(id) };
        },
        action: async ({ request, params }) => {
          const formData = await request.formData();
          const data = Object.fromEntries(formData.entries());

          data.rating = Number(data.rating);
          data.level_id = Number(data.level_id);
          data.instructor_id = Number(data.instructor_id);
          data.total_reviews = Number(data.total_reviews);
          data.total_hours = Number(data.total_hours);
          data.total_lectures = Number(data.total_lectures);
          data.current_price = Number(data.current_price);
          data.original_price = Number(data.original_price);
          data.is_bestseller = data.is_bestseller === "1";

          const id = params.id;
          const res = await CourseService.updateCourse(id, data);
          return res;
        },
        element: <EditCategory />,
      },
    ],
  },
]);

export default router;
