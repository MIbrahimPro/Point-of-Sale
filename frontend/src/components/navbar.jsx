import { useState, useEffect, useRef, useCallback } from "react";
// import { Switch, Flex, Text, Button, Avatar } from "@radix-ui/themes";
import { Flex, Avatar, Box } from "@radix-ui/themes";
// import { Moon, SunDim, PanelLeftOpen, PanelLeftClose, House, ShoppingBasket, ShoppingCart, History, UsersRound, LogOut } from 'lucide-react';
import { PanelLeftOpen, PanelLeftClose, House, ShoppingBasket, ShoppingCart, History, UsersRound, LogOut, FileSpreadsheet, BadgePlus } from 'lucide-react';
import { Link } from 'react-router-dom';

function Navbar() {

    // // =============for dark light mode =================



    // const getInitialTheme = () => {
    //     const savedTheme = localStorage.getItem("theme");
    //     if (savedTheme !== null) {
    //         return savedTheme === true;
    //     }
    //     if (savedTheme == null) {
    //         localStorage.setItem("theme", window.matchMedia('(prefers-color-scheme: dark)').matches);
    //     }
    //     return window.matchMedia('(prefers-color-scheme: dark)').matches;
    // };

    // const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

    // useEffect(() => {
    //     if (isDarkMode) {
    //         document.documentElement.classList.add('dark');
    //         localStorage.setItem("theme", true);
    //     } else {
    //         document.documentElement.classList.remove('dark');
    //         localStorage.setItem("theme", false);
    //     }

    //     return () => {
    //         document.documentElement.classList.remove('dark');
    //     };
    // }, [isDarkMode]);




    // ====================== for sidebar =========================

    const sidebarRef = useRef(null);

    const [SidebarOpen, setSidebarOpen] = useState(false);
    const closeSidebar = useCallback(() => {
        setSidebarOpen(prev => false);
    }, []);

    const handleClickOutside = useCallback((event) => {
        if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
            closeSidebar();
        }
    }, [closeSidebar]);

    useEffect(() => {
        if (SidebarOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [SidebarOpen, handleClickOutside]);

    return (
        <>
            <div
                // className={`fixed top-0 border-b-1 w-full h-10 flex justify-between items-center px-4 z-10 ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}>
                className='fixed top-0 shadow-md w-full h-10 flex justify-between items-center px-4 z-10 bg-gray-930 border-gray-300'>

                <div className="flex justify-start items-center gap-4">
                    {SidebarOpen ? (
                        <>
                            <PanelLeftClose color="white" onClick={(e) => { setSidebarOpen(false) }} className="w-5 h-5 cursor-pointer" />
                        </>
                    ) : (
                        <>
                            <PanelLeftOpen color="white" onClick={(e) => { setSidebarOpen(true) }} className="w-5 h-5 cursor-pointer" />
                        </>
                    )}
                    <p className="text-white text-lg font-medium tracking-tight">Point Of Sale</p>
                </div>

                {/* <Text as="label" size="2" weight="medium">
                    <Flex display="flex" align="center" justify="center" gap="2">
                        <Switch variant="classic" color="gray" checked={isDarkMode} onCheckedChange={(e) => { setIsDarkMode(e) }} highContrast />
                        {isDarkMode ? (
                            <>
                                <Moon color="#ffffff" className="w-5 h-5" />
                                <span className="mb-[-2pt]">Dark Mode</span>
                            </>
                        ) : (
                            <>
                                <SunDim color="#000000" className="w-5 h-5" />
                                <span className="mb-[-2pt]">Light Mode</span>
                            </>
                        )}
                    </Flex>
                </Text> */}

                <Flex gap="2" justify={"center"} align={"center"}>


                    <Avatar
                        size="2"
                        src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop"
                        fallback={
                            <Box width="24px" height="24px">
                                <svg viewBox="0 0 64 64" fill="currentColor">
                                    <path d="M41.5 14c4.687 0 8.5 4.038 8.5 9s-3.813 9-8.5 9S33 27.962 33 23 36.813 14 41.5 14zM56.289 43.609C57.254 46.21 55.3 49 52.506 49c-2.759 0-11.035 0-11.035 0 .689-5.371-4.525-10.747-8.541-13.03 2.388-1.171 5.149-1.834 8.07-1.834C48.044 34.136 54.187 37.944 56.289 43.609zM37.289 46.609C38.254 49.21 36.3 52 33.506 52c-5.753 0-17.259 0-23.012 0-2.782 0-4.753-2.779-3.783-5.392 2.102-5.665 8.245-9.472 15.289-9.472S35.187 40.944 37.289 46.609zM21.5 17c4.687 0 8.5 4.038 8.5 9s-3.813 9-8.5 9S13 30.962 13 26 16.813 17 21.5 17z" />
                                </svg>
                            </Box>
                        }
                    />

                    <div className="flex flex-col justify-center items-center gap-0 mt-[-0.75rem]">
                        {/* <p className="font-medium text-white">Alexander</p>
                        <p className="font-light mt-[-8pt] text-xs text-gray-300">(Admin)</p> */}

                        <p className="font-medium mb-[-0.5pt] text-white">Alexander</p>
                        <sub className="font-light mt-[-0.5pt] text-[0.75rem] text-gray-300">(Admin)</sub>

                    </div>

                </Flex>

            </div>


            {/* color <div ref={sidebarRef} className={` w-64 fixed top-10 bottom-0 shadow-md rounded-r-lg flex justify-start items-start transform transition-transform duration-300 z-9 ease-out ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-100 border-gray-300'} ${SidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}> */}
            <div ref={sidebarRef} className={` w-64 fixed top-10 bottom-0 shadow-md rounded-r-lg flex justify-between flex-col items-center px-3 transform transition-transform duration-300 z-9 ease-out text-gray-800 bg-gray-100 border-gray-300 ${SidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex justify-start items-start m-3 mb-8 mt-3 w-full flex-col">
                    <Link to="/" className="rounded-xl px-3 py-1 bg-white flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <House color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">Home</p>
                    </Link>
                    <Link to="/products" className="rounded-xl px-3 py-1 bg-gray-100 flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <ShoppingBasket color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">Products</p>
                    </Link>
                    <Link to="/add-product" className="rounded-xl px-3 py-1 bg-gray-100 flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <BadgePlus color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">Add Product</p>
                    </Link>
                    <Link to="/new-order" className="rounded-xl px-3 py-1 bg-gray-100 flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <ShoppingCart color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">New Order</p>
                    </Link>
                    <Link to="/history" className="rounded-xl px-3 py-1 bg-gray-100 flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <History color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">History</p>
                    </Link>
                    <Link to="/accounts" className="rounded-xl px-3 py-1 bg-gray-100 flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <UsersRound color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">Accounts</p>
                    </Link>
                    <Link to="/import" className="rounded-xl px-3 py-1 bg-gray-100 flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <FileSpreadsheet color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">Import Data</p>
                    </Link>
                </div>
                <div className="flex justify-start items-start m-3 mb-8 mt-3 w-full flex-col">
                    <Link to="/login" className="rounded-xl px-3 py-1 bg-gray-100 flex justify-start items-center gap-3 hover:bg-gray-30 w-full">
                        <LogOut color="rgb(48, 48, 48)" size={16} strokeWidth={2.5} />
                        <p className="text-gray-800 font-medium">LogOut</p>
                    </Link>

                </div>
            </div>
        </>
    )
}

export default Navbar