"use client"


export default function BlogCard({ images, date, time, title, comment }) {
    return (
        <div className="p-20 border border-black ">
      
                <img src={images} alt="Pic" />
           

            <div>
                <h2>{title}</h2>
            </div>

            <div>
                <p>{comment}</p>
                <div>
                    <h4>{date}</h4>
                    <h4>{time}</h4>
                </div>
            </div>
        </div>
    )
}