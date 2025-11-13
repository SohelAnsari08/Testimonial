import React from "react";
import Card from "./Card"
import { useState } from "react";
import { FiChevronLeft,FiChevronRight } from "react-icons/fi";

function Testimonial(props) {
    let reviews = props.reviews;
    const [index, setIndex] = useState(0);
    let n = reviews.length;
    console.log(index)
    function leftShiftHandler(){
        if(index-1<0){
            setIndex(n-1)
        }
        else{
            setIndex(index -1);
        }
    }
    function rightShiftHandler(){
        if(index +1 === n){
            setIndex(0);
        }
        else{
            setIndex(index+1);
        }
    }
    function surpriseHandler(){
        return setIndex(Math.floor(Math.random() * n))
    }

    return(
        <div className="w-[85vw] md:w-[700px] bg-white flex flex-col justify-center items-center mt-10 p-10 transition-all duration-700
         hover:shadow-xl rounded-md ">
            {/* Card Component */}
            <Card review= {reviews[index]}></Card>

            <div className="flex justify-center text-3xl mt-10 gap-3 text-violet-400 font-bold ">
                <button className="cursor-pointer hover:text-violet-500"
                onClick={leftShiftHandler} >
                    <FiChevronLeft/>
                </button>
                <button className="cursor-pointer hover:text-violet-500"
                onClick={rightShiftHandler}>
                    <FiChevronRight/>
                </button>
            </div>
            
            <div className="mt-5">
                <button 
                onClick={surpriseHandler}
                className="bg-violet-400 hover:bg-violet-500 transition-all duration-200
                cursor-pointer px-10 py-2 rounded-md font-bold text-white text-lg ">
                    Surprise me
                </button>
            </div>
        </div>
    )
}

export default Testimonial;