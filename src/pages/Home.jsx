import React from "react";
import Card from "../components/Card"; // import Card component

const Home = () => {
  return (
    <div className="p-4 flex flex-wrap gap-4 justify-center">
      <Card
        title="New album is released!"
        description="Click the button to listen on Spotiwhy app."
        imgUrl="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
        buttonText="Listen"
      />
      <Card
        title="Another album!"
        description="Check out this cool music."
        imgUrl="https://img.daisyui.com/images/stock/photo-1529655683826-aba9b3e77383.webp"
        buttonText="Play"
      />
    </div>
  );
};

export default Home;
