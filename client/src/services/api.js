import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

export const runTask = async (type, text) => {
  const res = await API.post("/task", {
    type,
    text,
  });

  return res.data;
};