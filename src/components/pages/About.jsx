import { FaUserGroup } from "react-icons/fa6";
import { FaBox } from "react-icons/fa";
import { FaEarthAmericas } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import storyImg from '../../assets/images/storyimg.avif'
import { FaRegHeart } from "react-icons/fa6";
import { FaEarthEurope } from "react-icons/fa6";


const About = () => {
  
  return (
    <>
      <section>
        <div className="about-container">
          <div className="container mx-3">
            <div className="about-heading-section flex justify-center mt-16 md:mt-36 pt-10 lg:pt-20 lg:mt-28">
              <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="heading-content ">
                <h3 className='text-4xl font-semibold text-center '>About Modiva</h3>
                <p className='text-center mt-5 lg:mx-48 leading-6  md:text-lg  lg:text-lg text-gray-600 dark:text-white'>We're on a mission to make quality fashion accessible to everyone while promoting sustainable and ethical practices in the industry.</p>
              </div>
            </div>

            {/*--review-customers----*/}
            <div className='my-10'>
              <div className='mx-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                <div data-aos="flip-up" className=' dark:bg-[#252F3D] bg-[#f5f6f7]  rounded-md '>
                  <div className="logo flex justify-center my-6">
                    <div className='bg-white h-14 w-14  text-gray-700 rounded-full flex justify-center pt-4 text-2xl'>
                      <FaUserGroup />
                    </div>
                  </div>
                  <div className="about-heading my-7">
                    <h5 className='text-3xl text-center font-bold'>2M+</h5>
                    <p className='text-center text-gray-600 text-sm my-2 dark:text-gray-500 '>Active Customers</p>
                  </div>
                </div>
                <div data-aos="flip-up" className=' dark:bg-[#252F3D] bg-[#f5f6f7]   rounded-md '>
                  <div className="logo flex justify-center my-6">
                    <div className='bg-white h-14 w-14  text-gray-700 rounded-full flex justify-center pt-4 text-2xl'>
                      <FaBox />
                    </div>
                  </div>
                  <div className="about-heading my-7">
                    <h5 className='text-3xl text-center font-bold'>15K+</h5>
                    <p className='text-center text-gray-600 text-sm my-2 dark:text-gray-500 '>Products Available</p>
                  </div>
                </div>
                <div data-aos="flip-up" className='dark:bg-[#252F3D]  bg-[#f5f6f7]   rounded-md'>
                  <div className="logo flex justify-center my-6">
                    <div className='bg-white h-14 w-14  text-gray-700 rounded-full flex justify-center pt-4 text-2xl'>
                      <FaEarthAmericas />
                    </div>
                  </div>
                  <div className="about-heading my-7">
                    <h5 className='text-3xl text-center font-bold'>120+</h5>
                    <p className='text-center text-gray-600 text-sm my-2 dark:text-gray-500'>Countries Served</p>
                  </div>                </div>
                <div data-aos="flip-up" className='dark:bg-[#252F3D]  bg-[#f5f6f7]   rounded-md '>
                  <div className="logo flex justify-center my-6">
                    <div className='bg-white h-14 w-14  text-gray-700 rounded-full flex justify-center pt-4 text-2xl'>
                      <FaHeart />
                    </div>
                  </div>
                  <div className="about-heading my-7">
                    <h5 className='text-3xl text-center font-bold'>98%</h5>
                    <p className='text-center text-gray-600 text-sm my-2 dark:text-gray-500'>Customer Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
            {/**--Our Story--- */}
            <div  className='story-container mx-3 mt-16  sm:my-20 md:my-24'>
              <div className="flex flex-col md:flex-row justify-between gap-8  items-center">
                <div data-aos="zoom-in" className='w-full md:w-[47%] rounded-md'>
                  <img
                    src={storyImg}
                    alt="loading"
                    className='rounded-lg'
                  />
                </div>
                <div data-aos="zoom-in" className="story-content w-full md:w-[50%]">
                  <h3 className='font-bold text-3xl'>Our Story</h3>
                  <p className='leading-6 my-7'>Founded in 2020, Modiva began with a simple idea: to create a fashion platform that combines style, sustainability, and accessibility. What started as a small online boutique has grown into a global community of fashion enthusiasts who share our vision.</p>
                  <p className='leading-6 my-7'>Today, we work with carefully selected brands and designers who align with our values of quality, sustainability, and ethical production. Our commitment to these principles has helped us build trust with our customers and create a positive impact in the fashion industry.</p>
                </div>
              </div>
            </div>
            {/*--Values--*/}
            <div className="values-container mx-3 rounded-xl my-10 lg:my-20 dark:bg-[#252f3d] bg-[#f3f3f3] pb-14">
              <h2 data-aos="fade-up" className='text-3xl pt-14 font-bold text-center'>Our Values</h2>
              <div className="our-values mt-12 mx-9 flex flex-col md:flex-row gap-8 justify-between items-center">
                <div data-aos="fade-up" className='w-full md:w-[30%]'>
                  <div className='flex justify-center'>
                    <div className='w-16 h-16 rounded-full bg-white dark:bg-[#1F2937] flex justify-center'>
                      <FaRegHeart className='text-3xl mt-4' />
                    </div>
                  </div>
                  <h5 className='text-center py-5 font-bold text-xl'>Quality First</h5>
                  <p className='text-center leading-5 text-gray-600 dark:text-white'>
                    We carefully curate our collection to ensure every item meets our high standards of quality and style.
                  </p>
                </div>

                <div data-aos="fade-up" className='w-full md:w-[30%]'>
                  <div className='flex justify-center'>
                    <div className='w-16 h-16 rounded-full dark:bg-[#1F2937] bg-white flex justify-center'>
                      <FaEarthEurope className='text-3xl mt-4' />
                    </div>
                  </div>
                  <h5 className='text-center py-5 font-bold text-xl'>Sustainability</h5>
                  <p className='text-center leading-5 text-gray-600 dark:text-white'>
                    We're committed to reducing our environmental impact and promoting sustainable fashion practices.
                  </p>
                </div>
                <div data-aos="fade-up" className='w-full md:w-[30%]'>
                  <div className='flex justify-center'>
                    <div className='w-16 h-16 rounded-full dark:bg-[#1F2937] bg-white flex justify-center'>
                      <FaUserGroup className='text-3xl mt-4' />
                    </div>
                  </div>
                  <h5 className='text-center py-5 font-bold text-xl'>Community</h5>
                  <p className='text-center leading-5 dark:text-white text-gray-600'>
                    We believe in building a community that shares our passion for fashion and sustainable living.
                  </p>
                </div>
              </div>
            </div>
            {/**--Our Team---*/}
            <div className="team-container mx-3 my-5  pb-5">
              <h3 data-aos="fade-up" className='font-bold text-3xl text-center'>Our Team</h3>
              <div className='flex flex-col my-12 md:flex-row flex-wrap gap-5 justify-between items-center'>
                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="data:image/jpeg;base64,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" alt="3D card" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}
                  <div>
                    <h2 className='text-center py-3'>Team Member</h2>
                  </div>

                </div>

                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD1gwjCP98eT0adkKS1IhFwN6k6Lx7GTplq4Yr2JTN4VQGC76rxtJ3HNcjLRn8TOaoflA&usqp=CAU" alt="3D card" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}
                  <div>
                    <h2 className='text-center py-3'>Team Member</h2>

                  </div>

                </div>

                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmUFDdzPgSrVv1b4HZyaHcHG2LmkXG6dVDccUPfsBbs-tID05WkUd4OpOBIQSW72w9KP8&usqp=CAU" alt="3D card" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}

                  <div>
                    <h2 className='text-center py-3'>Team Member</h2>

                  </div>
                </div>
                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUSExIWFhUTFRUVFRUXFRgWFRUYFxUWFhcVFRUYHSggGBolGxUVITEhJSktLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGi0lHx8vKy0tKystLS0tLS0rLS0tLS0tLS8tLS0tLS0tLS0tLS0tLS0tLS0tKy0tLSstLS0rLf/AABEIAL4BCgMBIgACEQEDEQH/xAAcAAACAwEBAQEAAAAAAAAAAAADBQIEBgcBAAj/xABEEAABAwIDBAcFBQUHBAMAAAABAAIRAyEEEjEFBkFREyJhcYGRoTJSscHRBxQj4fAVQoKSwlNiY3KisvEWM0OzJDST/8QAGgEAAwEBAQEAAAAAAAAAAAAAAAEDAgQFBv/EACkRAAICAQQCAQMEAwAAAAAAAAABAhEDBBIhMUFRIhNhsQUycZEUQlL/2gAMAwEAAhEDEQA/ANux4tNlGlWY6zXAmD6Oyn1ss1tbehuFylzS5r3uZ1SJGUAmxsfa5hA3d23hX16pbVADxTDA92R2ri8AO1vGnNXUeLJbldWbPL2T8dFNg5HlYoVPKdHH9QiBjh26a+CwaM/vHXdFRlwQxhkH/EboeaQbN29XwznkxUD3Bzps6zQ32h2AahPdpOzVarINqTDfsqM0Pis9Ww3t9jv6QVfHVU/JzZVK7Xg6TgcQajGPiMzQ6OIm8KwFWwLCKbAIMMb8FaDufqudnSujx7eaJRbH67F60f8AB+qkAkMKPVK9uYUvA5hNAvHt8kACwDABnygOcBmjjHHvVajtcHEdBGrM4PCxgpgBA8FmtnAfe2u49E8eAcFpV5Mu/BqMMdURzlndt7z0cHRdVcc+UtGRpEmT8Ik+C5Pt77Rn4ipN2UzcU+YNofwOk+Kw3RSMbO6DFsn2hbtU3YlrdSNJ1X5lO89cPL2uMeyetciRYcrKyd6ajj1nE21Jm6zuN7F7P0nh8Wx92un0PkVW24zNSIXD8BvzVY4OBBu2xnUaaHTVda2VvDTxdKBIcG9YEceU8U1IUo0cu3iow7xSVzVrN7KHW8Vn20Fl9jXRSyrx1GVf+7qbcPCBCtuGU3UuxNxQ7F6MN2IASmghuwqdPwqE/DIARPooFanZOa1BUq1CyAI4ajLUcYfsV7ZeHmmrdPDStCEL6FyofdymWIYQ8gXshdG9Ai5vw8FtHKIBq4ie8Ch9VlarbLVbzUT0DSdWYmqPB1Ok7+grN1G2hdmJ1Fnn51eRHZNz6Z+54eDY0Wnza1OmhwFvTTyKT7rsc3C4eJ/7FLj/AIbeBsmwrODbj5KDOxdCGpiAcYWkXdTczSLgB/8AQl9XBTiXEDRgJPfYCP4Sre1C5tVtZrS7I8OjmIIIkTFir2z6lDEPzNz035cpa4At1kXHb8U0xNOnXlD/AAjTkaR7rfgrQeeIQKFJzWgSDAj1+iOKh4hYZpdE2wdEix21n0qrWwC3rEg9joEFPgAVn8Vgw94JMRnH+spqvISTfRpKL5AOkiY8FRxmPLSABPWg3jhKv04gDkPks3tbENaYcYzVDB8AiCTZnJe008y23ELH7TrDDA4h5jKH0w2NS8ggg+BWxZ7I7gsN9qran3UZAYBLnODS4gtFmiNJDnXNoaecrLZRKzie3tqPrVHPNi90xytEdmnqlOnHTRSxbiT2yjbMwLqrsoFuak3StllFydIqdIZkdyPTq62iVtcFuk0tuNRyhSxG59gQIUvrxLrTSMY2oWie2xHDitf9nW38lYNLiMxEybWk+cAiTOqq7Q3acyk4tHsiVm8FVF/3XaZhqJtNrrcZKXKJTg4umdt3io5yDzukrMKmuza/S4Wk50zlAJPE8weIUuiCoyXQr+5qTcMmnQr4UuxIBd937F6aCYmihvZzQAsdRQH0EzLbqT6ITAQYigl2Jw5gp7ixHBL8UJaSgQXZDIpjtV6jSgHmo7EozTCvigtCEFXD/iHuX3R9iv4ujFX+EL4UwkAs2r1qFdvuVaNQTwDhUpn1cxZ11BwaDyuRyB08Fsugzvq04P4tGo0D+8yKrY5maceKztVjmHK8FsDL1gRPAWKvB+zmyrlUdP3VxI+60LE/gsEzxaMpt3t5pw2s0t1jvB/4We+z4zhGDXKXjzcanweFozSEaLD7KrrgDUotdpB7kPDYBoMxefmrD6Ale02ERc69/Ec0DLVMuHn3o7aoS/E7QFOJvIeeRhjS4x5LPbvb34V1WoDVeDVqNNMPaREgDIIt7U8eKErQnKmbSAVgN7qha6mQ4jrVhryfPzW+ACouwJk+y5riSWuaHC+sJDasv4J802T7o+AWZ2/hDU0E5ahNhpIF1qqYgARp2fBAdhWl+aIPNJ9Gk6fJbonqjuCpbdoCph6jC7JLT1vdPA37Vc6QCBK+qiQQRII8ECs/JeKoltYsJBAflLhdpgwSDyXRtk4ejQph73NbOk6nuHFUftN3SfRr1MQxoFB/Wa6QAHkEmmGi8yLW49hU6uHc9jHMAf1WjMLtgalvMLnyxvs7ME6uh5g94qb3dGwGdBLS0HzCWbzbXxFF+SQ3Q6ZiZ91Vdm7HqN/Ee4yJLbASR7PV01Wu3h2Yx+R5hzg1ocJlwjiB5z4KCikzruTjz2ZPYm3i53Xc57H2Mt6pExbkQVnd59i9DiQGA5KoztkREmCD4/FdFwWzaLes0Bx9fyUd5tnCqymWwalIjL1c0kuFo7SqRnTIzxNoNuZiM+Ca11nUn1KbrWs4kQeIgi6a5UfZ+FDMOwANEiSGxAJ1FuWngpGmuhdI4pcSYABGYxfFqjUcQmZIVqgaCTwSHEbbpwTxBiFe2qHOYQNVgcbTfmPMGJQBrMFtLPUg2kWCv1HcVhtisdUq5i4gtWm2i15bIdEDRAFPau2GCQLkahUmYrM3vGiS46vLs0cYKr1q9QkAWCAOjbBH4IPaUyAHBLN2f/rtTcEBMBZWozUJJ4AKX3Yc0UHrkEcAj5RySAo19m1WuD2GHNu1w1B8QmOzMbi3ENq5HtJg5mN5H3YHDkmL6HafPuU6VEgjrHXs5OVSZZw1FoENpsZxOVoAJ0mBxsEZtIgR8CR6KNEmdQbHh2qwHHkOPwSGQvOp8YRGE9n6hTzdnr2L2By/VkAKNtmX0wRcisB/+T1yPZLPx6B5Vaf+8Lre2Y6fDX/fIg8cwLfmuaYXDMa/24NOo0mQZs6Move41W4tLslNNvg7YwdqmKaGwogUywUL0hRAXslIBTTqS6oOTo7rcE0oulngklLEtFSoCY6/HjZOaMZU2LyUdrbIp4ug+hUEtdHgQZBC59svA/dQ/DuPWoPLNLOaeuw/yuA8DyXUcLok+9GxemaajP8AuNbpHtgaDvF1LLHcjowT2y5OfYut0riA7LlFnaQdZk8oSYPpZw19YvyxGXM4yOJjVXsVhmOMOE304IjdkuJBNQNYNG/kNVx3XZ6fZ7Sxoe6WB4HNwLQ7uBumNWu5tKWgF2ZkAiZl4ERzuq+MaxrZzaBWd1KratUBwlthfvkeoCILkxkfx+5r6gAAEjtvxNz6oD6fYk20XU+kLGggtN7o1FgIgk+a9Cjyuxg8DsQKhabSPNDGEp8p8UGrgaXBnqssaRQ21jWUW5jfuuslV2zRJdrccl7vlUa1rgyQQ4XlZB1RxvmKnlxLLHazePI8ctyNHW2y2lTJptOfhbVUsPvPXc4dJTIZxICUOqO94qDqr/eKpRMbYzaFNxdrfsVOljGC5zE9yXPqO94oD67veKYjsm6OJpnDNcSBrYmD5JrUrsj2m+YWb3E2fSqYOm57A5xJknvT52wsP/ZNQMB95ZnIzDQcQjdOz32+YS5+x6PSkdENBZWf2JQ/smoA0ReL2OnJTDx26hfAa9ym0fEKhMKzL26H4o7InU/oILY+PxVhgv8ArkkBJr7a/qETPqoNbYImXXuQMzu9T70nj9xzXa8nA/JYzeDYOIGJquZQqOYajnNc1pIIJzWjvXR8fgRUiQvNmYEMJMm4NiTCadCasaYd0tB5taYRxCgKdtJsFOk3M0OjVZNEsqhUaZBnQ+dlIBeoA59vBj20qpc/TOYHhqtlsDE9Jh2PmczZQamyabn5nNDr8RKvhjabYaIHIJ2Kg2G0RShYXRQx+Op0W5qjg0ep7gLlZ8jukc8+0PBilWbUYIzjMQNMwJkx22WJxe2qmgC3G+G06eKeBTkimIk2km5gLHVcMJ0XJkklJpo9HCm4JplDDuqVD1iVrdg/hkeCVYShHBN8LTKhKdsuo0iWIefvdSdHAOHaCNR6+SaUqsBUq+0Q0ZIa502JAOXnCs0a9NzdIPYTB85svTxQnOG6jx8uSGObjZYweJD3FptC9xNWDYoLNmG72vF/3XdU+cx8FWxNKo0S5pjnqPMWScGnyNTTXBgN7qs1HjmQkgFloNr1Syt0gaHZSDB4pljd76D6JZ91GYiJgW9EhsybMDUcMwY4t5hpjzVZzFvt2978PRw4o1KTiYgwJn1WbxlXCvrOc2m5rDoL+PFHAjPVGqtUpmCYMDU8AtJiGYUizXz4/VUxXDcPUpZJLyCHcoQM6R9nI/8AhU+93xWnAWa+zqkRgmA8z8VpQECFVU/jn/KPirkKniBFb+EfFWwgYzbTMG/BG6IxM8foqLMewkFlRr4BlrXAk6XEFAxtd1WAeqGiYnjpJ9LLWN7pNPiiM5KKtcjfo9LlFFK+p80v2XXOXK79027iCmLat/D6rTVOhxe5WfClbU6ohEHXgg1a8NJtb6rMb17dqMw9R9F+V7TTEwDGZ4BsRyKRo0+Cqio0PabHMP5XFvyVqm2B4Fc0+z3aeIqYjLUrOczJUdlMAZiQSYHaT5rpBPV8CgBhhnyihgFrdypYB9kGm+MRHOY8pSAvwvZXi9BSGfAIeIxdNsy4Ty4rHbc3id0xax/UAi2hgiT26pXjNo8jcrojgb7OeeoS6NPiN5Q3MxnVPvQCe8A2WO21i3G7nl5cdXG/5INWtdLdoV8xHILohiS6OTJmbXJ9nymQRPkiOxw40r/5vyVfUXUmNBGgkfBZyabHN3JGsWrywVRkSG0nD2abR3mfoou2pUOrvBoj1/NBrnKI4oTGpw02KPKihZNZmlw5MtU6s93Lie8pnSxPWaAOzuSimFYw7+sD2q1HOpM0dXF9do4T5wmtTaYptzvOtmjn2zwAWQo1pqidAPqlm2MW6rU6MGABfsE6eMKbxlVlqxtj9t0K7yG4Rj+boifEX9Uu2hslgdZmUOAcBrE6ieNwVYwLAwABMNqYgDDl8SaV+3KSA75HwKjmxLbaR0afNJyqTEbdlNjRCxeDp025iPBD/wCpWG2UpdtTb7HNc3KZHkCuE9AngnteYLMvJX6mzmxYLPYLa5GUuFgNU4ZvPS5FNoEzdbrHLQDRwJTdjuaUbuVm1KIc3R10xlMRTxTvxv4QrGdV8cPxAR7q+DzyQBhtg4/oqrM3sv6hPLNEHzAHiugYZ4pvzNDnPquZ0bRJEhv4nWc6GjKHGBHs2XO+hpBp6UgCLD107le3M2g92I6KnUcWU2PeMwBywMvVJ/zRquzLJWcGGDSs6dh2NzEyCDl0sAYdIjwV4NbPgluAw/RgAmZdM+CYNcJ8Fzs6o9ANoZejOvH5rFbwtH3TEZRoKbvKrTn4rYbUd+Gbc+Q581ksY0vpV6dutQrRF7taHj/akaFG4FUNxtMBwOZj/A5Zj0XWHHq+BXCt08Z0eMw7uVRrfB/UPo5d0ynLHYUkalV8Huzatj2Kw00y7OLu+FkuGF7TpzV7DUwPP5IEWg5K95seaVAxZz+oPEXPl8U1b3fqFiftAxR6RlOfZZm8XH6NC3ijukieaW2DZkqtTref1+SmK+hPBL6leXCbEHzERZDrYiPHVejR5LY0qVQXCNFQfcqOHq6nkI8TZSamK7JtU6bgDPohsKHUcgE6PHtklSyr5ui9lMR4V9h3dbuBKi8r2nZp7UCK+ExDi97i7qiYHbp9V5gblz+bo8rWVHD1YNTvPzV3CS1o5kfyjj3lIBkx8JjhznBYdHtLT/EI+aTtcBp+vBX8FUggkhveesf4dfNZkuCuOVMwmEe91UNIguMHsTmpuriQ2rmpiahaWjWQOMxZGxhyVX9Q2e6DHaYhaahvsQxrXUyS0ATlP0XiTT6R9DCSfLQk2juqRhqQ6O7WOc6Pei3eq+yNyi6jRL2Oa9z6mY/3QCW/JaY78iI6L/Sfops36bABZHZlNvRRSyJUmbbxt20ebvbPqUG0mXhzXWjjNk7r04aDOsgjkk3/AF1Tt1dNLG3oqm0d7qVXjl7gVWEp8WTkoeBpjCQ4OGkAFSzrK1Nu0z/5LL39u0/7UK5EVYTYzXEkuJIE3t2T2j8k23GYBiarQIPQPtEfvsHOVWbiKdLrU5AbWyy4cQcrpjVvDuT7da9YuygB1OtoZM9JMaaQNVf/AFo52vlZtwPZtx+RVloue76oOYS3v+RRmEkmBwGvipFiltNvU8/mkmGpQ8EtlvWBHMFuUjyK0lWg5w148FOjgAJtwQBW2TsyjRgUcOynabNGbxdqU3Y0wO5Epta2CSBZfOxjBYAutHIIAiKPwCsta1upA1VF2Lcezu+qrPxLQdZPIXKAG5xgHsie9cv3xxZdiajjoDl7OqA35Lcmq6C72QASecASuZY+q7MXOuHEk9hK6NOuWzl1T+KQqxYB6zeF+0IdV0o2IZw4HQj4FLalQhscRY+C7TzWMsO4ZYAi9+080VpVLDusO1WGvTBdB8yC9116TZAJugA4evs6rl6iXoEWcyjXqWQBUQa9RAFNt3vbzjy4+kptTcQYiXugx7o4Zj+6PVKsG1zqwaxuZzgA0WEmTxNgneEouYyXAyT13RIzkTlnSY9FhSV0UcHW6uD0Ycn2nEzwHVH1PirmCoZTZjP9RPmhtnkrmHceJPcE2KIbFs64kawfRfPa2RIhR2hWDSwk6gjyP5hAr1Q4Ngz1gvm9QtuWSvyfV6e5Yoyrig1Sm2J7EKoBaG+i9xR6h7iomp1W9wUn/JSKtdWDeB7nP9aL5lJs+x6KFWuJ15o9CqLXRf3Da/8Akr1cOwzYcOAUxgmch5BQJl7z2NVoFaTZiUaYdm7mFqhzOmquzVHVDlaG3JkjrA8lo9lbDpU2tdTa6Q3KC5xJgwDYWkq1gMIxoMCTGgEnx5eKvjFU2gCZPJvWNu0GPVepZ5lItsw/s9/yVptICSYAgXNhx4lKKu1nH2QG9p6zvp6Ko+q5xlxLj2mUhjl+Npiwlx7NPMqtUxznaAN7rnzKV1cWxntOv7ou7+UXQhjKj/YZlHN1z4DQIAauqRdx8SfmUE7Qn2BmPPRv5qvRwMmXkuPb8hwTKjRAQMA2k9/tOtyFh9VdoYYDQKbGorUgF+8VbJhn83DIP4tfSVzTEP4cFst/cblFOmO15H+kf1LFVHB2nku3AqjZ5+plcqKVVhZcGWnUcEsxo61tHCR+vJNnO4EJTtfqAGLTY966G+Dkq2U345wMREWVyhjuaVseajtNFcbgiVhNvo1JJcDdtWQvJS+mXMMFWulkaqiJtntRygHrxxkIIctGLDEoFaovnPUMIM9amw6F7Z7gZI8gpZJbU2VxQc5KPs0u6WwX3xVQZBGWkCOs6dXAeg8U/r0mhnXJp0gCWMEZnOvBP6lW2Y4tGhfU4Dgxukk6DvSXbFJojO/PXLsxAPUptizWg9vE317l4uOU8ua7o+pnCGn07VXS/uxcwczfxVmi6P8Ag/NUiKh0IHm75qVB1QfvN/lE+eq91nyqZY2w+oWM6KJzGZHAj8kqw2JxGbrBoAIFgn1HENa3r8Tbw/5UhiaK+Y/UJRWd8evwfZ/peOctLGn7/JQx+Jc1kmD4JDin1xli4cLRqn+267DTIGp0VKi7rgcmAKGNqRXMpY65Er6lUasK+GJqe65aCo6Y8VNjhbhJ1VXFEo5ZN0hPs3F1C+CIA1zWWg6RvvD1QW7MLq4Ad+5m01vCZ/s13P0UlNeys8U33E0TqhdYmRy0aO5osvQfAJOdqOdakz+J9h4NFz4wvhgnVL1Hl3Zo0dzRZezZ4VF6ptVgsyah/u+z4u08pQw6tU1OQcm6+LtfKFYw+EA4K7SpwkMrYPZzW8EzpUwF4wIrUAEaiUlAIjUAFaURqE0I7EAc+39rhuI6xIljS23C/wAw5ZY1mG9/Cy1n2lUs1WkP8M/7nLA1qrnno6VmjV/0XdifxR52dfJlt73ayHDl+vnCs7v7NZinl1RpdTZENMxnk2cOMR6qjQotZwmPae6T5dvctXuxtClTGUtIaST2meYWdUpvHUTeieNZbmExe6VJ92M6Mni23mIhUMZu0KLC59Z/IQ0CTwF1tv2zQjquE8uKx29G2emc1gNmknx0/XeuDTyy71C3R6erhgWN5NqvwJ6uApuEHN35r/RDoYVjHWk2/eggdwhS6VVC9+YutlBMcyBb817CPn30FrkElpgTGV0aFD/ZhN848lOpDx2oVLFlhynRaZhI9/ZZP/kHl+aJs/Zop1WVXPzBhJiIkwRrOimas3HkvhWWJQjJUykJyg7XaHx2q/I5rXZZNzElKnlzSXGqTz6rSJ5niQgiqo1HLGPDjx/tRXNqcuX97su06oOoAPZcHtH0Us6TMeWmOB9O5X8LVJ1158+1UbIxKW82LqMNNrKeYZS4nlJiP9KSff6p1YQuiCjLRYGyXbUw3s9UcRp2LwdQ4ym+D6XS74wik/Bk9nYlziczTYGJ7Ao/t5zesaeto5QtBXoZRRdAvbvVnDYAOfU6osQNOxc8Nqm+PR1ZNzxx59mWG8x400Zm8gfDckG/wWpdslvuDyVLH7OY1ohgBLmjTmVSThT4IQU9y5FuzdvukVLgDqH4pl/1b/eCBtDBsb1Q2OqXePNFp7JpEA9GLgHRc30YSbO7/JyQivJuaNABW2MUGBGavXPDJNCK1DCmCkMM1EaUJpRWBABGlHY1DYIRQUAFBUgUIFSzIAxH2lGHUzzY9vqPqufirFgIA1XSPtJpTRpv915b/M2f6VzZzZ7l2Yn8Tgzr5A85eZdoOCsDGHmhZSe5SFNXVnI2iX32o4wCY+Sq7RqEGWkE8UeoDEZg0ebj9FVLwLNEnmUSocXI+pbVgQ9pHbwVpuKCX1cOXaoMuZaJAWLlEotkhr0vJTNUOEFKxXHOO+ymHoWQHiLYJbobIjawKptrFSFUJ70Z2PyXmvU+lVAVFPpUbx7LLkgo+B9oBK+kWi3X2VWrZn06LqgZAMWueE84usznSs3jx3KgNTaFTMctelEmByHBV8Zi6zssvpkZuB1Wo2tun0bKbuiOapM08udzY4yBxSnE7sVXAZcI83GlJw+S8eS55R7sXxwxVWxTnMpghsNcYIdJ8k+w1J4bma4AugnM2bwOIKV1t08UILcJUs4mzDor+J2y3C0qdKvhqjXtkEGQTrDuYU4Q+b48FZzX0lz5ZZx2KdTIAYXmATl0GvPuSvHbQc4sBpPHXB4XjgEwrspYpjHsFQZQQ8yQJ1gHkBz5rJ7UxtNjopvc4t4l0iexVeLc6RFZdqtsZ43Hg1A5zHAZS2CL3ClR2q0NAkWAHkFkcTtBzjcnzVXpjzVI6WC7JS1k30jvDEUFBapgqpIICiNKE1WKbUgCU2qw0oLSpApgHDlLMgyvQUAGBUwUGVNqAKm39n/eMO+lxIls6ZhcT5R4rj2Nw1SkS2pTcwgwczSPXQ967eF45y1GbiYnjUjg/THmhve4ro/2l0GjDNcGtDulHWDQHey+06wuRnEvB9r4K8ZNqzmlBRdDIt5r0GFVpV3EfkpCqexatom0n2HdUKG5AfWPIeqE6o7mPL6otjSQSsyyCOreY/XJeFx5+gUS1ZZpUgzcaOR8B9VMYpvM+SrZVJlMIoe5FsYhvNefe28JKruYvgxOjO4ZYF+dwBFu9aunvZisG4UacNotALA0C83JdaSZnVZPZwuE1262Qw/3SP15qedLaX0jbnR137M9v1sdQfWqtiH9G0xGYAST6x4KG096a5xNTD4drT0ZAJi4sJJJMATI8F79mNLodm0RqYc495cSo7p1mOfVlvXqnM4wIOuvmuS+l7O2qbfopbZG1msFRtUOvOSllLgOel+4LIbdwONxIFWvSc8gAAuNNhieRIXZ2UWjQQsvvbsYAHEMcQWNOZs2d+ip5YSSuLN4ZRbqSMnu/t7G4OgKbcHmptJMjrmSbyWOKsu3xbXe2jU2dSqVHnKGOgOJiY/EbawXuGaKjnU206QqZokskAEgEBxJIvfRap26OFc1ofRY9zAAHES63bqs4pTk6vo1mhCK67MbtLYOGeOvsOqw/wCC7L/67Ki3czZREn7208WkiWni021Gi3j91MMLinEcnvA8g6FmcVucc7orvjM6OsTaTxVm5Igoxkf/2Q==" alt="3D card" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}

                  <div>
                    <h2 className='text-center py-3'>Team Member</h2>

                  </div>
                </div>
              </div>
              <div className='flex flex-col my-12 md:flex-row flex-wrap gap-5 justify-between items-center'>
                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9alx5nk8Zvvzm5sRnFJgXImqyOVS62lmSAiKik97iLEVNkpK9hX0aUa35iXB5J7xL6O4&usqp=CAU" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}
                  <div>
                    <h2 className='text-center py-3 font-bold'>John Doe</h2>
                    <p className='text-center'>Co-founder</p>
                  </div>

                </div>

                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREShPjJTqiwDcOcDGKIFrfpa3P9sVS8-7waMa1qkuBefJGTCC4OyH0dxy8A_e06svOUa8&usqp=CAU" alt="3D card" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}
                  <div>
                    <h2 className='text-center py-3 font-bold'>John Doe</h2>
                    <p className='text-center'>Co-founder</p>

                  </div>

                </div>

                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlLdZcDskeIPXT19eu1rJ3o4IDTe5t7whfXeXoH8nYHwFIkdSflUx02HnmnAlZdwEhaXM&usqp=CAU" alt="3D card" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}

                  <div>
                    <h2 className='text-center py-3 font-bold'>John Doe</h2>
                    <p className='text-center'>Co-founder</p>

                  </div>
                </div>
                <div data-aos="fade-up" className="hover-3d">
                  {/* content */}
                  <figure className="w-72 rounded-2xl">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEbtCEke4NjB-O8BaoVKPb2vyPE_wl19DAhifVbwiXSMkzschA96p9GQPmA91sIx5loqQ&usqp=CAU" alt="3D card" />
                  </figure>
                  {/* 8 empty divs needed for the 3D effect */}

                  <div>
                    <h2 className='text-center py-3 font-bold'>John Doe</h2>
                    <p className='text-center'>Co-founder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About