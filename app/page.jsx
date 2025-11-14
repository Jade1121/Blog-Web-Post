import BlogPost from "@/page/BlogPost";

export default function Home() {
  return (
    <div>

    <div id="Hero" className="h-auto">
      <h1>Discover Stories That Matter</h1>

      <p>Explore insightful articles on technology, design, and development from industry experts.</p>

      <button>Start Reading</button>
    </div>

    <BlogPost />

    </div>
  );
}
