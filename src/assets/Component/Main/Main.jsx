import React, { Suspense } from "react";
import Posts from "../Posts/Posts";

const Main = () => {
  const dataFeatch = fetch("https://jsonplaceholder.typicode.com/posts").then(
    (res) => res.json()
  );
  return (
    <div>
      <h2 className="text-5xl font-medium text-center mb-10 text-emerald-400">
        This is main component
      </h2>
      <Suspense fallback={<p>loading......</p>}>
        <Posts dataFeatch={dataFeatch}></Posts>
      </Suspense>
    </div>
  );
};

export default Main;
