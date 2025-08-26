import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { personalityMap } from "../data";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "./App.css";

function App() {
  const [results, setResults] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [activeType, setActiveType] = useState(null);

  const showCountries = (type) => {
    if (activeType === type) {
      setResults([]);
      setActiveType(null);
    } else {
      setResults(personalityMap[type] || []);
      setActiveType(type);
    }
  };

  const toggleWishlist = (name) => {
    setWishlist((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  return (
    <div className="App">
      <video autoPlay muted loop id="bgVideo">
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      <div className="overlay"></div>
      <img
        src="https://res.cloudinary.com/dgde8cwjk/image/upload/v1756157953/Tripoint%20Folder/tripoint_t3menb.png"
        alt="Tripoint Logo"
        className="tripoint-logo"
      />

      <div className="container">
        <h1>Find Your Travel Match</h1>
        <p>Select what best describes you:</p>
        <div className="buttons">
          <button onClick={() => showCountries("adventurous")}>
            I'm Adventurous
          </button>
          <button onClick={() => showCountries("romantic")}>
            I'm Romantic
          </button>
          <button onClick={() => showCountries("relaxed")}>
            I Need Relaxation
          </button>
          <button onClick={() => showCountries("cultural")}>
            I Love Culture
          </button>
          <button onClick={() => showCountries("luxury")}>I Want Luxury</button>
          <button onClick={() => showCountries("foodie")}>I'm a Foodie</button>
          <button onClick={() => showCountries("beach")}>Beach Please</button>
        </div>

        {results.map((country, idx) => (
          <div className="country show" key={idx}>
            <h3>
              <img
                src={country.flag}
                alt={`${country.name} flag`}
                style={{
                  width: "28px",
                  margin: "10px",
                  marginTop: "0px",
                  verticalAlign: "middle",
                }}
              />
              {country.name}
            </h3>
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              autoplay={{ delay: 10000, disableOnInteraction: false }}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              pagination={{ clickable: true }}
              className="custom-swiper"
            >
              {country.slides.map((slide, i) => (
                <SwiperSlide key={`slide-${i}`}>
                  {slide.type === "video" && slide.url ? (
                    <video
                      src={slide.url}
                      autoPlay
                      muted
                      loop
                      className="slide-img"
                    />
                  ) : slide.type === "list" && Array.isArray(slide.content) ? (
                    <div
                      className="slide-text-overlay"
                      style={{ backgroundImage: `url(${slide.url})` }}
                    >
                      <div>
                        <h3
                          style={{
                            fontSize: "20px",
                            marginBottom: "12px",
                            color: "#fff",
                          }}
                        >
                          <strong>{slide.title}</strong>
                        </h3>
                        <ul
                          style={{
                            textAlign: "left",
                            padding: "0 20px",
                            fontSize: "14px",
                            lineHeight: "1.7",
                          }}
                        >
                          {slide.content.map((item, index) => (
                            <li key={index} style={{ marginBottom: "6px" }}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="slide-text-overlay"
                      style={{ backgroundImage: `url(${slide.url})` }}
                    >
                      {slide.content}
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
            <div
              className={`wishlist ${
                wishlist.includes(country.name) ? "active" : ""
              }`}
              onClick={() => toggleWishlist(country.name)}
            >
              {wishlist.includes(country.name)
                ? "❤️ In wishlist"
                : "♡ Add to wishlist"}
            </div>
          </div>
        ))}

        {wishlist.length > 0 && (
          <div id="quoteSection">
            <h2>Your Wishlist</h2>
            <p>{wishlist.join(", ")}</p>
            <a
              className="whatsapp-link pulse"
              href={`https://wa.me/2347063342417?text=${encodeURIComponent(
                "Hi Tripoint Travels! I'm interested in these: " +
                  wishlist.join(", ")
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Get a custom quote on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
