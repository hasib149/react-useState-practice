import React, { use, useState } from "react";
import Post from "../Post/Post";
import Aside from "../Aside";

const Posts = ({ dataFeatch }) => {
  const data = use(dataFeatch);
  console.log(data);
  const [selectedTitle, setseletedTitle] = useState([]);

  const handleTitleClick = (title) => {
    const newTitle = [...selectedTitle, title];
    setseletedTitle(newTitle);
  };

  return (
    <section className="w-11/12 mx-auto">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-9 grid grid-cols-3 gap-3">
          {data.map((post) => (
            <div key={post.id}>
              <Post post={post} handleTitleClick={handleTitleClick}></Post>
            </div>
          ))}
        </div>

        <aside className="col-span-3 bg-indigo-300 p-4 rounded-xl">
          <Aside selectedTitle={selectedTitle}></Aside>
        </aside>
      </div>
    </section>
  );
};

export default Posts;
