import React from "react";

const Post = ({ post, handleTitleClick }) => {
  const { title, body } = post;
  return (
    <div
      className="bg-stone-300 p-5 rounded-xl space-y-3"
      onClick={() => handleTitleClick(post.title)}
    >
      <h2>
        <span className="text-orange-400 text-xl">Title: </span>
        {title}
      </h2>
      <p>
        {" "}
        <span className="text-orange-400 text-xl">Description: </span>
        {body}
      </p>
    </div>
  );
};

export default Post;
