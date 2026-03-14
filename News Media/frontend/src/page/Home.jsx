import React, { useEffect, useState } from "react";
import Post from "../components/Post";
import Pagination from "../components/Pagination";
import { useLocation ,useNavigate } from "react-router-dom";
export default function Home() {
  let navigate = useNavigate();
  let [news, setNews] = useState([]);
  let [dataLink, setDataLink] = useState();
  let location = useLocation();
  let search = new URLSearchParams(location.search);
  let page = search.get("page");
  useEffect(() => {
    let fetchData = async () => {
      let res = await fetch("http://localhost:4000/api/news?page=" + page);
      if (res.ok) {
        let data = await res.json();
        setDataLink(data.dataLink)
        setNews(data.data);

        window.scroll({top:0 , left:0 ,behavior:'smooth'})
      }
    };
    fetchData();
  }, [page]);

  let deletedData = (_id) =>{
    if(news.length==1 && page>1){
      navigate('/?page=' + (page - 1));
    }else{
      setNews(item =>item.filter(remove=>remove._id!==_id))
    }
    
  }

  return (
    <>
      <div className="space-y-3">
        <div className="mx-auto p-8">
          <div className="space-y-6">
            {!!news.length &&
              news.map((post) => <Post post={post} key={post._id} deletedData={deletedData}/>)}

            {!!dataLink && news.length !== 0 && <Pagination dataLink={dataLink} page={page || 1} />}
            {news.length == 0 ?<h3 className="text-center text-green-400">There is no Data</h3> :""}
          </div>
        </div>
      </div>
    </>
  );
}
