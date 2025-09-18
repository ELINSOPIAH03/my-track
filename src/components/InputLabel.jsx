import React from "react";

export default function InputLabel({ lable, placholder,name, validation, type = "text", value, onChange }){
    return(
        <div className="flex flex-col justify-start gap-2 text-start">
            <p className="text-md font-bold text-gray-600 ">{lable}</p>
            <input 
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className="border-2 p-2 border-blue-600 text-sm text-black bg-white rounded-lg focus:outline-1 focus:outline-blue-600 "
                placeholder={placholder} />
            {validation && (
                <p className="text-xs text-red-500">{validation}</p>
            )}
        </div>
    );
}