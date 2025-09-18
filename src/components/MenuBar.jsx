import React from "react";

import { NavLink } from "react-router-dom";
import {
    HomeIcon as HomeOutline,
    DocumentTextIcon as DocOutline,
    UserIcon as UserOutline,
} from "@heroicons/react/24/solid";

import {
    HomeIcon as HomeSolid,
    DocumentTextIcon as DocSolid,
    UserIcon as UserSolid,
} from "@heroicons/react/24/solid";

export default function MenuBar() {
    const tabs = [
        {
            path: "/",
            label: "Soal 1",
            activeIcon: HomeSolid,
            inactiveIcon: HomeOutline,
        },
        {
            path: "/InputData",
            label: "Soal 2",
            activeIcon: DocSolid,
            inactiveIcon: DocOutline,
        },
        {
            path: "/InputValidasi",
            label: "Soal 3",
            activeIcon: UserSolid,
            inactiveIcon: UserOutline,
        },
    ];

    return (
        <div className="flex justify-around border-t bg-gray-100 py-2">
            {tabs.map((tab) => (
                <NavLink
                    key={tab.path}
                    to={tab.path}
                    className={({ isActive }) =>
                        `flex flex-col items-center text-sm ${isActive ? "text-blue-500 font-semibold" : "text-gray-500"
                        }`
                    }
                >
                    {({ isActive }) => {
                        const Icon = isActive ? tab.activeIcon : tab.inactiveIcon;
                        return (
                            <>
                                <Icon
                                    className={`w-6 h-6 mb-1 ${isActive ? "text-blue-500" : "text-gray-500"
                                        }`}
                                />
                                <span
                                    className={isActive ? "text-blue-500 font-semibold text-sm " : "text-gray-500 text-sm"}
                                >
                                    {tab.label}
                                </span>
                            </>
                        );
                    }}
                </NavLink>
            ))}
        </div>
    );
}
