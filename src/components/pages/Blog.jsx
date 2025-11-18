
const Blog = () => {
  return (
    <>
      <div className="blog-container px-4 sm:px-6 lg:px-10">
        <div className="container mx-auto">
          {/* Heading */}
          <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="blog-heading text-center mt-16 sm:mt-28 pt-10 md:mt-36 lg:mt-16 lg:pt-28">
            <h2 className="text-3xl dark:text-gray-500 sm:text-4xl md:text-5xl lg:text-6xl uppercase font-semibold">
              Latest Blog
            </h2>
            <p className="py-3 sm:py-4 dark:text-gray-500 text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Discover the latest trends: How sustainability is shaping high-street fashion in 2025.
            </p>
          </div>

          {/* Blog Cards */}
          <div className="blog-wrapper grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            
            {/* Blog Card 1 */}
            <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="my-5 dark:bg-[#19202c] bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition duration-300 group">
              <div className="overflow-hidden">
                <img
                  src="https://andshop-react.netlify.app/static/media/post1.9424ebbc.png"
                  alt="Blog 1"
                  className="w-full h-64 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <a href="#" className="block text-lg text-orange-400 font-semibold">
                  24 February 2022
                </a>
                <p className="text-2xl font-semibold pt-3">
                  The Luxury Winter Accessory That's Trending Now
                </p>
                <p className="text-md font-medium text-gray-500 py-3 leading-6">
                  No matter what you want to spend on your wardrobe, there are three pieces that can
                  always elevate your look — shoes, handbags, and sunglasses.
                </p>
                <button className="text-orange-500 font-semibold hover:text-orange-600 transition">
                  Read More →
                </button>
              </div>
            </div>

            {/* Blog Card 2 */}
            <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="my-5 dark:bg-[#19202c] bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition duration-300 group">
              <div className="overflow-hidden">
                <img
                  src="https://andshop-react.netlify.app/static/media/post2.81cb9e34.png"
                  alt="Blog 2"
                  className="w-full h-64 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <a href="#" className="block text-lg text-orange-400 font-semibold">
                  29 January 2018
                </a>
                <p className="text-2xl font-semibold pt-3">
                  Fresh Ways To Style Leather Shorts For Spring
                </p>
                <p className="text-md font-medium text-gray-500 py-3 leading-6">
                  We spent spring break this year in California with Cody’s family and it was such a
                  fun getaway. Cody’s family always goes hard on vacation.
                </p>
                <button className="text-orange-500 font-semibold hover:text-orange-600 transition">
                  Read More →
                </button>
              </div>
            </div>

            {/* Blog Card 3 */}
            <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="my-5 dark:bg-[#19202c] bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition duration-300 group">
              <div className="overflow-hidden">
                <img
                  src="https://andshop-react.netlify.app/static/media/post3.a01f1b65.png"
                  alt="Blog 3"
                  className="w-full h-64 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <a href="#" className="block text-lg text-orange-400 font-semibold">
                  14 February 2021
                </a>
                <p className="text-2xl font-semibold pt-3">
                  Shopbop Spring Sale Selects (All Under/Around $100!)
                </p>
                <p className="text-md font-medium text-gray-500 py-3 leading-6">
                  STRAIGHT LEG DENIM (UNDER $100) – Love all the Ribcage Levi’s styles! They are all
                  really flattering. Since these are wider leg, I stuck with my usual size.
                </p>
                <button className="text-orange-500 font-semibold hover:text-orange-600 transition">
                  Read More →
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
