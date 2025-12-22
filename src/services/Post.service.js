import api from "./api";
const API_URL = import.meta.env.VITE_POST_URL || "/posts";

// ฟังก์ชันดึงโพสต์ทั้งหมด
export const getAllPosts = async () => {
  return await api.get(API_URL);
};
export const getById = async (id) => {
  return await api.get(`${API_URL}/${id}`);
};

export const getByAuthorId = async (author) => {
  return await api.get(`${API_URL}/author/${author}`);
};

// ฟังก์ชันสร้างโพสต์ใหม่
export const createPost = async (post) => {
  return await api.post(API_URL, { post });
};

// ฟังก์ชันอัปเดตโพสต์ตาม ID
export const updatePost = async (id, title, content) => {
  return await api.put(`${API_URL}/${id}`, { title, content });
};

// ฟังก์ชันลบโพสต์ตาม ID
export const deletePost = async (id) => {
  return await api.delete(`${API_URL}/${id}`);
};

const PostService = {
  getAllPosts,
  createPost,
  getById,
  getByAuthorId,
  updatePost,
  deletePost,
};
