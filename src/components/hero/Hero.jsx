import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import logo from "../../assets/logo.png"
import bgImg from "../../assets/bg img.jpg"

const MySwal = withReactContent(Swal)

const navigation = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Find Donors', href: '#' },
    { name: 'Contact', href: '#' },
]

export default function Hero() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    // Function to show SweetAlert for protected links
    const handleProtectedClick = (e, name) => {
        e.preventDefault()
        if (name === "Home") return; // Home pe kuch na kare

        MySwal.fire({
            icon: 'info',
            title: 'Login Required',
            text: 'Please login first to access this page.',
            confirmButtonText: 'Go to Login',
            confirmButtonColor: '#dc2626',
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = '/login'
            }
        })
    }

    return (
        <div className="bg-white">
            {/* Navbar */}
            <header className="absolute inset-x-0 top-0 z-50">
                <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
                    <div className="flex lg:flex-1">
                        <a href="#" className="-m-1.5 p-1.5 flex items-center">
                            <span className="sr-only">Blood Bank</span>
                            <img alt="" src={logo} className="h-20 w-auto" />
                            <p className='text-red-600 font-bold text-xl ml-2 tracking-wide'>Blood Bank</p>
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex lg:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                        >
                            <span className="sr-only">Open main menu</span>
                            <Bars3Icon aria-hidden="true" className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Desktop menu */}
                    <div className="hidden lg:flex lg:gap-x-12">
                        {navigation.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => handleProtectedClick(e, item.name)}
                                className="text-sm font-bold text-white text-lg hover:text-red-600 transition"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>

                    {/* Login/Register buttons */}
                    <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-3">
                        <a
                            href="/login"
                            className="rounded-md border border-red-600 px-4 py-2 text-sm font-semibold text-red-600
                            hover:bg-red-600 hover:text-white transition duration-300"
                        >
                            Log in
                        </a>
                        <a
                            href="/signup"
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white
                            hover:bg-red-700 transition duration-300"
                        >
                            Register
                        </a>
                    </div>
                </nav>

                {/* Mobile Menu */}
                <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
                    <div className="fixed inset-0 z-50" />
                    <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                        <div className="flex items-center justify-between">
                            <a href="#" className="-m-1.5 p-1.5 flex items-center">
                                <img alt="" src={logo} className="h-16 w-auto" />
                                <p className="ml-2 text-red-600 font-bold text-xl tracking-wide">Blood Bank</p>
                            </a>
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(false)}
                                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                            >
                                <span className="sr-only">Close menu</span>
                                <XMarkIcon aria-hidden="true" className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="mt-6 flow-root">
                            <div className="-my-6 divide-y divide-gray-500/10">
                                <div className="space-y-2 py-6">
                                    {navigation.map((item) => (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            onClick={(e) => handleProtectedClick(e, item.name)}
                                            className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-gray-800 hover:bg-red-50 transition"
                                        >
                                            {item.name}
                                        </a>
                                    ))}
                                </div>
                                <div className="py-6 flex flex-col gap-2">
                                    <a
                                        href="/login"
                                        className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-red-600
                                        border border-red-600 hover:bg-red-600 hover:text-white transition"
                                    >
                                        Log in
                                    </a>
                                    <a
                                        href="/signup"
                                        className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-white bg-red-600 hover:bg-red-700 transition"
                                    >
                                        Register
                                    </a>
                                </div>
                            </div>
                        </div>
                    </DialogPanel>
                </Dialog>
            </header>

            {/* Hero Section */}
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 -z-10"
                    style={{ backgroundImage: `url(${bgImg})` }}
                ></div>

                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
                    <h1 className="text-5xl font-extrabold tracking-tight text-red-600 sm:text-7xl drop-shadow-md">
                        Donate Blood, Save Lives
                    </h1>
                    <p className="mt-6 text-lg font-medium text-gray-100 sm:text-xl/8 drop-shadow-sm">
                        Join our community of lifesavers. Find donors, give blood, and help save lives today.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a
                            href="#"
                            onClick={(e) => handleProtectedClick(e, "Find Blood")}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:bg-red-700 transition duration-300"
                        >
                            Find Blood
                        </a>
                        <a
                            href="#"
                            onClick={(e) => handleProtectedClick(e, "Become a donor")}
                            className="rounded-md border border-red px-4 py-2 text-sm font-semibold text-red-600 bg-transparent hover:bg-red-600 hover:text-white hover:border-transparent transition duration-300"
                        >
                            Become a donor <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
