"use client";
import Image from "next/image";
import { LuPen, LuPencil } from "react-icons/lu";
import { MdDelete } from "react-icons/md";
import ToDO from "./components/ToDO";
import { useState } from "react";

export default function Home() {
  const [data, setData] = useState("");
  const [mainTask, setMainTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(data);

    setMainTask([...mainTask, { data }]);
    console.log(mainTask);
    setData("");
  };
  
  const deleteHandler=(i)=>{
    let copyTsak =[...mainTask]
    copyTsak.splice(i,1)
    setMainTask(copyTsak)

  }

  let render = <h2 className="p-2">No Task Available</h2>;

  if (mainTask.length > 0) {
    render = mainTask.map((t, i) => {
      return (
        <li  key={i} className="flex items-center justify-between p-2   ">
          <input type="checkbox" id="1" className="p-2 flex items-center justify-center " />
          <div className="flex justify-between text-xl pl-4 gap-20  ">
            <h5>{t.data}</h5>
            <button onClick={()=>{deleteHandler(i)}} className="flex items-center gap-1">
            <LuPencil />
            <MdDelete />
          </button>
          </div>

          
        </li>
      );
    });
  }

  return (
    <div className=" flex justify-center items-center w-full">
      <div className="p-5 ">
        <div className="flex mt-2 mb-3">
          <h1 className="text-3xl bolt font-bold  "> Todo App </h1>
        </div>
        <form className="flex gap-2  " onSubmit={submitHandler}>
          <div>
            <input
              type="text"
              placeholder="Add a new task"
              className=" p-1 border rounded-md"
              value={data}
              onChange={(e) => {
                setData(e.target.value);
              }}
            />
          </div>
          <div>
            <button className="border bg-blue-400 text-white px-3 rounded-md p-1">
              Add
            </button>
          </div>
        </form>

        <div className=" bg-slate-300 rounded-md mt-4 flex   ">
          <div className="pl-2 flex  ">
            <ul className="">{render}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}
