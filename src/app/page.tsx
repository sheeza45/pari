import Image from "next/image";

export default function GalleryPage() {
  const images = ["/gallery/pic1.jpg", "/gallery/pic2.jpg", "/gallery/pic3.jpg", "/gallery/pic4.jpg"];

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
        📸 My Image Gallery
      </h1>

      {/* Grid Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition"
          >
            <Image
              src={src}
              alt={`Gallery ${index + 1}`}
              width={400}
              height={300}
              className="w-full h-60 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
