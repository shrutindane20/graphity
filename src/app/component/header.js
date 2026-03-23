"use client";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
<nav className="w-full h-17 bg-gray-800 flex  px-5 items-center justify-between md:px-8">
      <div className=" flex justify-between md:w-[300px]">
          <div className="text-amber-50 text-4xl">XUNO</div>

          <div className=" hidden md:block p-0 flex items-center ml-10"> 
            <div className="flex items-center  border-amber-50 rounded-4xl border">
              <div className="border border-amber-50 py-[5px] px-8 rounded-4xl font-bold bg-amber-50">Persone</div>
            <div className="px-8 text-amber-50 py-1 font-bold">Business</div>
            </div>
          </div>
      </div>
        <div className="flex items-center">
          <div className="md:block hidden bg-amber-50 text-1xl font-bold material-icons px-8 py-[5px] mr-4 border rounded-4xl "><a href="#">Sing Up</a></div>
          <div className="text-white text-4xl"><a href="#">&#8801;</a></div>
        </div>
      </nav>
