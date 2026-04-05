import { useState } from "react";
import { summarizeVideo } from "../api/api";
import Result from "../components/Result";

export default function Home() {
  const [url, setUrl] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    try {
      setLoading(true);
      const res = await summarizeVideo(url);
      setData(res);
    } catch (err) {
      alert("Error fetching summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        🎥 YouTube Video Summarizer
      </h1>

      <input
        type="text"
        placeholder="Enter YouTube URL"
        className="w-full p-3 border rounded mb-4"
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        onClick={handleSummarize}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Summarizing..." : "Summarize"}
      </button>

      {data && <Result data={data} />}
    </div>
  );
}