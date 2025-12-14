import axios from "axios";

const instance = axios.create({
  baseURL: 'http://localhost:3000/api/courses',
  timeout: 1000,
  headers: {'apiKey': 'your-secret-api-key-2025'}
});

export async function getCourses(page) {
    const response = await instance.get(`/paginated?page=${page}`);
    if (response.status !== 200) {
        throw new Error('Failed to fetch courses');
    }
    return response.data;
}

export async function getCourseById(id) {
    const response = await instance.get(`/${id}`);
    if (response.status !== 200) {
        throw new Error('Failed to fetch courses');
    }
    return response.data;
}

export async function createCourse(data) {
    const response = await instance.post('/', data);
    if (response.status !== 201) {
        throw new Error('Failed to create course');
    }
    return response.data;
}

export async function updateCourse(id, data) {
    const response = await instance.put(`/${id}`, data);
    if (response.status !== 200) {
        throw new Error('Failed to update course');
    }
    return response.data;
}

export async function deleteCourse(id) {
    const response = await instance.delete(`/${id}`);
    if (response.status !== 200) {
        throw new Error('Failed to delete course');
    }
    return response.data;
}