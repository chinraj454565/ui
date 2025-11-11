"use client";

interface TagDetailProps {
  title: string;
  description?: string;
}

export default function TagDetail({ title, description }: TagDetailProps) {
  return (
    <section className="py-6 bg-white">
      <div className="container px-4">
        <h2 className="text-xl md:text-2xl font-semibold">{title}</h2>

        {description && (
          <p className="mt-2 text-sm md:text-base">{description}</p>
        )}
      </div>
    </section>
  );
}
