"use client"

import BlogCard from "@/components/BlogCard"
import BlogPic from "@/assets/BlogPic.jpg"


export default function BlogPost() {
    return (
        <div className="">
          <div>
             <h2>Latest Articles</h2>  
             <p>Stay updated with the latest insights and tutorials</p>  
          </div>

          <BlogCard 
            images={BlogPic}
            title="Web Development"
            comment="Learn the fundamentals of building modern web applications with React, TypeScript, and Tailwind CSS."
            time="2:31 AM"
            date="November 14 2025"
          />  

         <BlogCard 
            image={BlogPic}
            title="Web Development"
            comment="Learn the fundamentals of building modern web applications with React, TypeScript, and Tailwind CSS."
            time="2:31 AM"
            date="November 14 2025"
          />  

         <BlogCard 
            image={BlogPic}
            title="Web Development"
            comment="Learn the fundamentals of building modern web applications with React, TypeScript, and Tailwind CSS."
            time="2:31 AM"
            date="November 14 2025"
          />  

         <BlogCard 
            image={BlogPic}
            title="Web Development"
            comment="Learn the fundamentals of building modern web applications with React, TypeScript, and Tailwind CSS."
            time="2:31 AM"
            date="November 14 2025"
          />  
        </div>
    )
}