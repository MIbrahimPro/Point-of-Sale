import Navbar from "../components/navbar"

function Login() {

    return (
        <>
            <Navbar />
            <div className="min-h-screen flex justify-center items-center bg-gray-50">
                <div className="bg-white flex justify-center items-center px-8 py-10 rounded-xl border border-gray-200 shadow-md max-w-sm w-full mx-auto">
                    <div className="w-full">
                        <h4 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                            Login to your Account
                        </h4>

                        <form className="space-y-2">
                            <div>
                                <label
                                    htmlFor="username"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Username
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    placeholder="Enter your username"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm transition duration-150 ease-in-out"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-gray-700 mt-3"
                                >
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    required
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm transition duration-150 ease-in-out"
                                />
                            </div>

                            <div className="flex items-center justify-end">
                                <a
                                    href="#"
                                    className="text-sm font-medium text-gray-600 hover:text-gray-800 transition duration-150 ease-in-out"
                                >
                                    Forgot password?
                                </a>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150 ease-in-out"
                                >
                                    Sign In
                                </button>
                            </div>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Don't have an account?
                                <a
                                    href="/new-acc"
                                    className="font-medium text-gray-900 hover:text-gray-700 ml-1 transition duration-150 ease-in-out"
                                >
                                    Create one
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login