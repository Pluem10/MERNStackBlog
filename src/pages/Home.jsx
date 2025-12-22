import React, { useState } from "react";
import Post from "../components/Post";

const Home = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "ลิเวอร์พูลเปิดบ้านถล่มแมนยู 4-0",
      cover: "https://thethaiger.com/th/wp-content/uploads/2022/04/livmun.jpg",
      author: "ManUtdFan",
      createdAt: "2024-06-01",
      summary:
        "ลิเวอร์พูลโชว์ฟอร์มโหด เปิดแอนฟิลด์ถล่มแมนเชสเตอร์ ยูไนเต็ด 4-0",
    },
    {
      id: 2,
      title: "นักแบดมินตันไทยคว้าเหรียญทองซีเกมส์",
      cover:
        "https://www.badmintonthai.or.th/upload/news/16931547241874531080.jpg",
      author: "Kaewta",
      createdAt: "2025-12-08",
      summary: "นักแบดมินตันทีมชาติไทยคว้าเหรียญทองในประเภทเดี่ยวชาย",
    },
  ]);

  return (
    <div className="space-y-4">
      {posts.map((post, index) => (
        <Post postDetail={post} index={index} key={post.id} />
      ))}
    </div>
  );
};

export default Home;
