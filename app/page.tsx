"use client";

import { useState } from "react";

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!image) {
      alert("Please select an image first");
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const formData = new FormData();
      formData.append("file", image);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/predict`, {

        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Prediction failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Backend error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-blue-50">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Microplastic Detection AI
      </h1>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
        className="mb-4 text-gray-800"
      />

      <button
        onClick={handleUpload}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white"
      >
        {loading ? "Analyzing..." : "Upload & Detect"}
      </button>

      {result && (
        <div className="mt-6 p-4 bg-white rounded shadow text-gray-800">
          <p><b>Type:</b> {result.type}</p>
          <p><b>Confidence:</b> {(result.confidence * 100).toFixed(2)}%</p>
          <p><b>Contamination Level:</b> {result.contamination_level}</p>
        </div>
      )}
    </main>
  );
}
