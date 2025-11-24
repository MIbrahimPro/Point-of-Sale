import Navbar from "../components/navbar"
import { Meh } from 'lucide-react';

function NotFound() {

    return (
        <>
            <Navbar />
            <div className="min-h-screen text-lg font-semibold w-full flex justify-center items-center flex-col gap-5">
                <Meh size={32} />
                404 | Page Not Found
            </div>
        </>
    )
}

export default NotFound