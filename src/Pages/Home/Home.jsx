import React, { useEffect, useState, useCallback, useRef } from "react";
import "./Home.css";
import gsap from "gsap";
import Button from "../../Components/Button/Button";
import Marquee from "../../Components/MarqueeCustom/Marquee";
import america from "../../assets/Images/america.jpg";
import french from "../../assets/Images/french.jpg";
import indian from "../../assets/Images/indian.jpg";
import italian from "../../assets/Images/italian.jpg";
import ancestors from "../../assets/Images/ancestorsSmarter.gif";
import { useLenis } from "lenis/react";
import CustomEase from "gsap/CustomEase";
import music from "../../assets/Audio/khabyMusic.mp3";

export default function Home() {
  const [images, setImages] = useState([]);
  const [shuffledImages, setShuffledImages] = useState([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const fetchAndPreloadImages = useCallback(async () => {
    setLoading(true);
    setImagesLoaded(false);

    try {
      const promises = Array.from({ length: 20 }, () =>
        fetch("https://foodish-api.com/api/").then((res) => res.json())
      );
      const results = await Promise.all(promises);
      const imgs = results.map((r) => r.image);

      const preload = imgs.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            img.onload = resolve;
            img.onerror = resolve;
          })
      );

      await Promise.all(preload);

      setImages(imgs);
      setShuffledImages([...imgs].sort(() => Math.random() - 0.5));
      setImagesLoaded(true);
    } catch (err) {
      console.error("Error fetching food images:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    gsap.registerPlugin(CustomEase);
    CustomEase.create("smoothEase", ".77, 0, .175, 1");
    fetchAndPreloadImages();
  }, [fetchAndPreloadImages]);

  const showModal = () => {
    gsap.to(".credits-modal", {
      right: "10px",
      ease: "power3.inOut",
      duration: 0.65,
    });
  };

  const closeModal = () => {
    gsap.to(".credits-modal", {
      right: "-500px",
      ease: "power3.inOut",
      duration: 0.65,
    });
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(music);
      audioRef.current.loop = true;
    }
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="main-home-page">
      <div className="home-page">
        <div className="top-group">
          <div className="top-text-group">
            <h1>FOODIE MARQUEE</h1>
            <span>
              A really cool and interactive marquee that has food images! : )
            </span>
          </div>

          <div className="btn-group-right">
            <div className="right-btns">
              <Button onClick={showModal} text={"CREATOR CREDITS"}></Button>
              <Button onClick={fetchAndPreloadImages} text={"REFRESH IMAGES"} />
            </div>
            <div className="line"></div>
            <div className="text">
              <span>
                Try scrolling up and down! It has a set of 20 food images, Click
                the Refresh button to get new images!
              </span>
            </div>
          </div>
        </div>

        {loading && (
          <div className="loading-message">
            <h2>Loading delicious food images...</h2>
          </div>
        )}

        {imagesLoaded && !loading && (
          <div className="marquee-grp">
            <Marquee baseDirection="left">
              <div className="images-marquee">
                {images.map((src, i) => (
                  <img key={i} src={src} alt={`food-${i}`} />
                ))}
              </div>
            </Marquee>
            <Marquee baseDirection="right">
              <div className="images-marquee">
                {shuffledImages.map((src, i) => (
                  <img key={i} src={src} alt={`food-shuffled-${i}`} />
                ))}
              </div>
            </Marquee>
          </div>
        )}
      </div>

      <div className="credits-modal">
        <div onClick={closeModal} className="close-btn-wrapper">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M2.56088 0.439875C1.97588 -0.146625 1.02487 -0.146625 0.439875 0.439875C-0.146625 1.02487 -0.146625 1.97588 0.439875 2.56088L7.86487 9.98587L0.439875 17.4109C-0.146625 17.9959 -0.146625 18.9454 0.439875 19.5319C1.02487 20.1169 1.97588 20.1169 2.56088 19.5319L9.98587 12.1069L17.4109 19.5319C17.9959 20.1169 18.9454 20.1169 19.5319 19.5319C20.1169 18.9454 20.1169 17.9959 19.5319 17.4109L12.1069 9.98587L19.5319 2.56088C20.1169 1.97588 20.1169 1.02487 19.5319 0.439875C18.9454 -0.146625 17.9959 -0.146625 17.4109 0.439875L9.98587 7.86487L2.56088 0.439875Z"
              fill="white"
            />
          </svg>
        </div>
        <div className="title">
          <h1>Taste the Nation</h1>
        </div>
        <div className="description">
          <span>
            The concept of this app is simple as hell, but if i just code what
            is required for this game it will not give me those hours, for this
            project i am getting $5/hour to eat food, and obviously... who wants
            less food, so i am typing this random shi. Enjoy.
          </span>
        </div>
        <div className="image">
          <img
            src={
              "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmw3Z3AxcTdmcGZiNnozcXhyZW45OG05dmlqNHNoMG1yM3prajZibSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/4qX2yrDCQSys9Y1hOT/giphy.gif"
            }
            alt=""
          />
          <div className="play-pause-btn" onClick={toggleMusic}>
            <div className="svg-wrapper">
              {isPlaying ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-pause-icon lucide-pause"
                >
                  <rect x="14" y="3" width="5" height="18" rx="1" />
                  <rect x="5" y="3" width="5" height="18" rx="1" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="white"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-play-icon lucide-play"
                >
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              )}
            </div>
            <div className="span-wrapper">
              <span>{isPlaying ? "Pause Audio" : "Play Audio"}</span>
            </div>
          </div>
        </div>
        <div className="credits-title-x">
          <span>Credits</span>
          <p>
            Mohit Tiwari is the developer and the API that is being used here is
            Foodish API
          </p>
        </div>
      </div>
    </div>
  );
}
