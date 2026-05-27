import { useEffect, useState } from "react";

const Navbar = () => {

    const [time, setTime] =
        useState(new Date());

    // Live clock
    useEffect(() => {

        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);

    }, []);

    return (
        <div className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/70 border border-slate-800 
    rounded-2xl px-4 md:px-6 py-4 flex flex-col md:flex-row gap-4 md:gap-0 
    items-start md:items-center justify-between shadow-2xl"
        >

            {/* Left */}
            <div>

                <h1 className="text-xl md:text-2xl font-bold">
                    DeskFlow Pro 🚀
                </h1>

                <p className="text-slate-400 text-sm">
                    Smart Ticket Triage System
                </p>

            </div>

            {/* Right */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-between">

                {/* Clock */}
                <div className="bg-slate-800 px-4 py-2 rounded-xl text-sm border border-slate-700">
                    {time.toLocaleTimeString()}
                </div>

                {/* Avatar */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center font-bold shadow-lg">
                    A
                </div>

            </div>

        </div>
    );
};

export default Navbar;