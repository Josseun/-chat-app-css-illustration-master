import React from "react";
import { IconChevronCompactLeft } from "@tabler/icons-react";
import { IconDotsVertical } from "@tabler/icons-react";
import { IconCircle } from "@tabler/icons-react";
import avatarImg from "./assets/images/avatar.jpg";
import DogImg from "./assets/images/dog-image-1.jpg";
import DogImg1 from "./assets/images/dog-image-2.jpg";
import DogImg2 from "./assets/images/dog-image-3.jpg";
import { IconChevronCompactRight } from "@tabler/icons-react";

function Desktop() {
  return (
    <>
      <div className="lg:block ssm:hidden md:hidden">
        <div className="bg-Gray-100 w-full h-screen flex justify-center items-center gap-10">
          <div className="w-100 h-155 left-0 top-0 absolute bg-linear-50 to-Pink-500 from-Purple-500 rounded-br-[280px] rounded-bl-[95px]"></div>
          <div>
            <Phone />
          </div>
          <div className="z-50">
            <h1 className="text-5xl font-bold text-Purple-950">
              Simple booking
            </h1>
            <p className="w-120 text-lg">
              Stay in touch with our dog walkers through the chat interface.
              This makes it easy to discuss arrangements and make bookings. Once
              the walk has been completed you can rate your walker and book
              again all through the chat.
            </p>
          </div>
          <div className="w-70 h-130 right-0 bottom-0 absolute bg-Gray-300 rounded-br-[280px] rotate-180"></div>
        </div>
      </div>
    </>
  );
}

function Mobile() {
  return (
    <>
      <div className="lg:hidden ssm:block ">
        <div className="bg-Gray-100 w-full h-full flex flex-col justify-center items-center gap-20 py-20">
          <div className="w-50 h-100 left-0 top-0 absolute bg-linear-50 to-Pink-500 from-Purple-500 rounded-br-[280px]"></div>
          <div className="">
            <Phone />
          </div>
          <div className="flex flex-col justify-center items-center">
            <h1 className="text-3xl font-bold text-Purple-950">
              Simple booking
            </h1>
            <p className="w-83 text-center flex justify-center items-center text-lg">
              Stay in touch with our dog walkers through the chat interface.
              This makes it easy to discuss arrangements and make bookings. Once
              the walk has been completed you can rate your walker and book
              again all through the chat.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function PhoneChat() {
  return (
    <>
      <div>
        <Desktop />
        <Mobile />
      </div>
    </>
  );
}

export default PhoneChat;

function Phone() {
  return (
    <>
      <div className="bg-Gray-100 text-Gray-100 w-full max-w-80 h-full border-t-12 border-x-10 border-b-12 border-white rounded-4xl shadow-Purple-300 shadow-2xl relative">
        <div className="bg-white absolute left-12 w-20 rounded-b-3xl flex p-1.5"></div>
        <div
          className="flex  justify-between px-3 pt-5
          items-center py-3 bg-linear-to-r from-Purple-500 to-Pink-500 rounded-t-4xl rounded-b-lg"
        >
          <div className="flex items-center gap-2 justify-center">
            <IconChevronCompactLeft stroke={2} size={12} />
            <div className="border-2 rounded-full border-Gray-100">
              <img src={avatarImg} className="rounded-full" width={20} alt="" />
            </div>
            <div>
              <div className="text-[8px] font-bold text-white">
                Samuel Green
              </div>
              <div className="text-[6px] text-Purple-300">
                Available to Walk
              </div>
            </div>
          </div>
          <IconDotsVertical size={10} className="ml-10" stroke={2} />
        </div>
        <div className="text-Purple-500 flex flex-col gap-1 py-2 bg-Gray-100 border-2 rounded-t-none border-t-0 border-Gray-300 rounded-3xl px-3 text-[4.2px]">
          <p className="pr-7 pl-3 py-2 bg- rounded-xl w-24 bg-Gray-300 font-bold">
            That sounds great. I’d be happy with that.
          </p>
          <p className="pr-5 pl-3 py-2 bg- rounded-xl w-24 bg-Gray-300 font-bold">
            Could you send over some pictures of your dog, please?
          </p>
          <div className="flex justify-center flex-col items-end py-2 gap-1">
            <div className="flex gap-2">
              <img className="rounded-xl" width={30} src={DogImg} alt="" />
              <img className="rounded-xl" width={30} src={DogImg1} alt="" />
              <img className="rounded-xl" width={30} src={DogImg2} alt="" />
            </div>
            <p className="pl-3 pr-5 py-2 bg- rounded-xl rounded-br-none w-24 bg-Gray-300 font-bold flex items-center">
              Here are a few pictures. She’s a happy girl!
            </p>
            <p className="pl-3 py-2 bg- rounded-xl w-27 rounded-br-none bg-Gray-300 font-bold flex items-center">
              Can you make it?
            </p>
          </div>

          <p className="pr-6 pl-3 py-2 bg- rounded-xl w-24 bg-Gray-300 font-bold flex items-center">
            She looks so happy! The time we discussed works. How long shall I
            take her out for?
          </p>
          <p className="pr-3 pl-3 py-2 bg-linear-to-r from-Purple-500 to-Pink-500 text-Gray-300 rounded-xl w-28 bg-Gray-300 font-bold flex items-center justify-between">
            <span className="flex gap-3 justify-center items-center">
              <IconCircle /> 30 minute walk
            </span>
            <span className="text-[10px] font-bold text-white">$29</span>
          </p>
          <p
            className="pr-3 pl-3 py-2 bg-linear-to-r from-Purple-500 to-Pink-500 text-Gray-300
           rounded-xl w-28 bg-Gray-300 font-bold flex items-center justify-between"
          >
            <span className="flex gap-3 justify-center items-center">
              <IconCircle />1 hour walk
            </span>
            <span className="text-[10px] font-bold text-white">$49</span>
          </p>
          <div className="flex justify-center items-center mt-2 relative">
            <input
              type="text"
              placeholder="Type a message…"
              className="w-full h-8 text-[11px bg-white pl-5 rounded-4xl"
            />
            <span className="absolute right-3 bg-Purple-950 rounded-full w-5 h-5 flex justify-center items-center text-white">
              <IconChevronCompactRight size={5} stroke={5} />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
