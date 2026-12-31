'use client';

import Button from "./Button";

const Header = () => {
  return (
    <header className="flex items-center justify-between w-full h-16 px-4 bg-gray-800 text-white">
        <h1 className="text-lg font-bold">XueHanYu</h1>
        <nav>
            <ul className="flex space-x-4">
                <li><a href="#" className="hover:underline">Home</a></li>
                <li><a href="#" className="hover:underline">About</a></li>
                <li><a href="#" className="hover:underline">Contact</a></li>
            </ul>
        </nav>
        <Button variant="primary">Log In</Button>
    </header>
  );
}

export default Header;
