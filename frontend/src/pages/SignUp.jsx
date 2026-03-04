import Navbar from "../components/navbar"
import { Image } from 'lucide-react';


function SignUp() {

    return (
        <>
            <Navbar />
            <div className="min-h-screen flex justify-center items-center bg-gray-50">
                <div className="bg-white flex justify-center items-center px-8 py-10 rounded-xl border border-gray-200 shadow-md max-w-sm w-full mx-auto">
                    <div className="w-full">
                        {/* Title Section */}
                        <h4 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                            Create a New Account
                        </h4>

                        {/* Form Section */}
                        <form className="space-y-2">

                            {/* 🖼️ Upload Picture Tile */}
                            <div className="pb-3">
                                <label
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Profile Picture (Optional)
                                </label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                    <div className="flex justify-center flex-col items-center space-y-1 text-center">
                                        <Image />
                                        <div className="flex flex-col text-sm text-gray-600 justify-center">
                                            <label
                                                htmlFor="file-upload"
                                                className="relative cursor-pointer bg-white rounded-md font-medium text-gray-700 hover:text-gray-900 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-gray-500"
                                            >
                                                <span>Upload a file</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                            </label>
                                            <p className="pl-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs text-gray-500">
                                            PNG, JPG, GIF up to 10MB
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Username Field */}
                            <div>
                                <label
                                    htmlFor="new-username"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Username
                                </label>
                                <input
                                    type="text"
                                    id="new-username"
                                    name="username"
                                    placeholder="Choose your username"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm transition duration-150 ease-in-out"
                                />
                            </div>

                            {/* Password Field */}
                            <div>
                                <label
                                    htmlFor="new-password"
                                    className="block text-sm font-medium text-gray-700 mt-3"
                                >
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="new-password"
                                    name="password"
                                    placeholder="Enter a secure password"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm transition duration-150 ease-in-out"
                                />
                            </div>

                            {/* Repeat Password Field */}
                            <div>
                                <label
                                    htmlFor="repeat-password"
                                    className="block text-sm font-medium text-gray-700 mt-3"
                                >
                                    Repeat Password
                                </label>
                                <input
                                    type="password"
                                    id="repeat-password"
                                    name="repeat-password"
                                    placeholder="Re-enter your password"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm transition duration-150 ease-in-out"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-3">
                                <button
                                    type="submit"
                                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150 ease-in-out"
                                >
                                    Sign Up
                                </button>
                            </div>
                        </form>

                        {/* Login Link */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Already have an account?
                                <a
                                    href="/"
                                    className="font-medium text-gray-900 hover:text-gray-700 ml-1 transition duration-150 ease-in-out"
                                >
                                    Log In
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SignUp