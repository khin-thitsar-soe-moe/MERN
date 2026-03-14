import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function CreatePost() {
  let { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [author, setAuthor] = useState("");
  const [type, setType] = useState("");
  const [error, setError] = useState([]);

  // const createNews = (e) => {
  //   e.preventDefault();
  //   let news = { title, description, author, type };
  //   axios
  //     .post("http://localhost:4000/api/news", news)
  //     .then((res) => {
  //       console.log(res);
  //       navigation.navigate("/");
  //     })
  //     .catch((e) => {
  //       setError(Object.keys(e.response.data.errors));
  //     });
  // };

  useEffect(() => {
    let fetchNew = async () => {
      if (id) {
        let res = await axios.get("http://localhost:4000/api/news/" + id);
        setTitle(res.data.post.title);
        setDescription(res.data.post.description);
        setAuthor(res.data.post.author);
        setType(res.data.post.type);
      }
    };
    fetchNew();
  }, [id]);

  let submitNews = (e) => {
    e.preventDefault();
    let news = { title, description, author, type };
    // axios
    //   .post("http://localhost:4000/api/news", news)
    //   .then((res) => {
    //     console.log(res);
    //     navigation.navigate("/");
    //   })
    //   .catch((e) => {
    //     setError(Object.keys(e.response.data.errors));
    //   });
    try {
      let res ;
    if(id){
       res = axios.post("http://localhost:4000/api/news/" + id, news);
    } else {
       res = axios.post("http://localhost:4000/api/news", news);
    }
    if(res.status == 200){
      navigation.navigate("/");
    }
    } catch (e) {
       setError(Object.keys(e.response.data.errors));
    }
  };
  return (
    <>
      <div className="mx-auto p-8 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl">
          <h1 className="text-2xl font-bold mb-6 text-gray-800">
            {id ? "Edit New" : "Create New"}
          </h1>
          <ul className="list-disc px-6">
            {error.map((err, i) => (
              <li className="text-red-800 text-sm" key={i}>
                {err}
              </li>
            ))}
          </ul>
          <form action="" onSubmit={submitNews}>
            <div className="mt-5">
              <label
                htmlFor=""
                className="block text-sm font-medium text-gray-700"
              >
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="enter title..."
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div className="mt-5">
              <label
                htmlFor=""
                className="block text-sm font-medium text-gray-700"
              >
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="enter title..."
                rows="5"
                className=" mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div className="mt-5">
              <label
                htmlFor=""
                className="block text-sm font-medium text-gray-700"
              >
                Author
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="enter title..."
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div className="mt-5">
              <label
                htmlFor=""
                className="block text-sm font-medium text-gray-700"
              >
                Types
              </label>
              <div className="flex space-x-2 items-center">
                <input
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  placeholder="enter type..."
                  type="text"
                  className="mt-2 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
                {/* <button className="bg-green-600 mt-1 py-1 py-2 px-4 text-white rounded-md hover:bg-green-700 transition">+</button> */}
              </div>
            </div>
            <div className="">
              <button className="w-full bg-green-600 mt-1  py-2 px-4 text-white rounded-md hover:bg-green-700 transition">
                {id ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
