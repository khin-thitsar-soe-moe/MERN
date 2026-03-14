import React from "react";
import axios from "axios";
import { Link } from 'react-router-dom'
export default function Post({post , deletedData}) {
  
  let deleteNews = async() =>{
    let res = await axios.delete('http://localhost:4000/api/news/'+post._id)
    if(res.status == 200){
      deletedData(post._id);
    }
  }
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6">
        <h2 className="text-2xl font-semibold text-green-800">{post.title}</h2>
        <p className="text-gray-600 mt-2">{post.description}</p>
      </div>
      <div className="px-6 pb-6">
        <span className="text-sm text-gray-500">Published on: {post.date}</span>
        <div className="flex justify-between items-center mt-4">
          <div>
            <a href="" className="text-green-600 hover:text-green-800">
            Read More...
          </a>
          <div className="text-sm text-gray-500">Author: {post.author}</div>
          </div>
          <div className="">
            <Link onClick={deleteNews} className="bg-red-600 text-white rounded-md shadow-sm mr-2 p-2">Delete</Link>
            <Link to={'/update/'+post._id} className="bg-green-600 text-white rounded-md shadow-sm p-2">Update</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
