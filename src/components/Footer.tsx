import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0f0f1e] py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 flex items-center gap-2">
            © 2025 Adriano Rabello. Made with{" "}
            <Heart className="w-4 h-4 text-red-500 fill-red-500" /> and dedication.
          </p>
          <p className="text-gray-500">
            Senior Full Stack Software Engineer
          </p>
        </div>
      </div>
    </footer>
  );
}
