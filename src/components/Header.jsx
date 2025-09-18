import React from "react";
export default function Header({title}) {
    return (
        <div className="w-full p-4 bg-white text-gray-500 font-bold text-normal md:text-lg text-left">
            {title}
        </div>
    );
};