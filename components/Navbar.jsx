"use client"

import Link from "next/link";

export const metadata = {
    title: "My Blogweb",
    description: "My first website"
};

export default function RootLayout() {
    return (
        <div className="flex justify-between border border-black">
            <div>
                <h2>Blogpost</h2>
            </div>

            <div className="border border-black flex ">
                <Link href="Home">Home</Link>
                <Link href="Blog">Blog</Link>
                <Link href="SignIn">Sign In</Link>
            </div>
        </div>
    )
}