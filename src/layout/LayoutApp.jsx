
import React from 'react';
import MenuBar from '../components/MenuBar';
import Header from '../components/Header';
export default function LayoutApp({ children, title }) {
    return (
        <div className="w-full">
            <div className="h-screen w-sm bg-white flex flex-col md:w-md">
                <Header title={title} />
                <div className="flex-1 overflow-y-auto">
                    {children}
                </div>

                <MenuBar />
            </div>
        </div>
    );
}