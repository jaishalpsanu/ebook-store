import { useNavigate } from "react-router-dom"
import TopRatedBooks from "./TopRatedBooks"

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <section
        className="home-hero relative isolate w-full min-h-[calc(100vh-80px)] flex items-center overflow-hidden px-6 md:px-16"
      >
        <video
          className="home-hero__video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/book-hero.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 max-w-2xl text-white">

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Discover Your Next Favorite Book
          </h1>

          <p className="text-base md:text-lg mt-6 text-gray-200">
            Explore thousands of amazing books.
            Find your perfect story and start reading today!
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Shop Now
          </button>

        </div>
      </section>

      <TopRatedBooks />
    </>
  );
}

export default Home