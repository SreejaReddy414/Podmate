import React from "react";
import Navbar from "./Navbar";
import { podcastData, usersData } from "../assets/assets";
import AlbumItem from "./AlbumItem";
import PodcastItem from "./PodcastItem";
const DisplayHome = () => {
  return (
    <>
      <Navbar />
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Featured Podcasters</h1>
        <div className="flex overflow-auto">
          {usersData.map((item, idx) => (
            <AlbumItem
              key={idx}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Today's Top Talks</h1>
        <div className="flex overflow-auto">
          {podcastData.map((item, idx) => (
            <PodcastItem
              key={idx}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default DisplayHome;
