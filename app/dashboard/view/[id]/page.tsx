import { notFound } from "next/navigation";

type Block = {
  type: string;
  data: any;
};

interface PageProps {
  params: { id: string };
}

export default async function DocumentView({ params }: PageProps) {
  const { id } = await params;

  // Fetch the document from your API
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/blocks?documentId=${id}`, {
    cache: "no-store", // ensures fresh data
  });

  if (!res.ok) return notFound();

  const json = await res.json();
  const blocks: Block[] = json?.content?.blocks || [];

  return (
    <div className="max-w-3xl mx-auto py-10">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "header":
            const level = block.data.level as 1 | 2 | 3 | 4 | 5 | 6;
            const HeadingTag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
            return <HeadingTag key={index} className="font-bold my-4">{block.data.text}</HeadingTag>;
          case "paragraph":
            return <p key={index} className="my-2">{block.data.text}</p>;
          case "list":
            if (block.data.style === "ordered") {
              return (
                <ol key={index} className="list-decimal ml-6 my-2">
                  {block.data.items.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ol>
              );
            } else {
              return (
                <ul key={index} className="list-disc ml-6 my-2">
                  {block.data.items.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              );
            }
          case "quote":
            return (
              <blockquote key={index} className="border-l-4 border-gray-400 pl-4 italic my-4">
                {block.data.text} <br />
                {block.data.caption && <span className="text-sm font-semibold">{block.data.caption}</span>}
              </blockquote>
            );
          case "embed":
            return (
              <div key={index} className="my-4">
                <iframe
                  width="100%"
                  height="400"
                  src={block.data.embed}
                  title="Embedded content"
                  allowFullScreen
                />
              </div>
            );
          case "image":
            return (
              <div key={index} className="flex flex-col items-center">
                <img src={block.data.file.url} alt={block.data.caption || "Image"} className="rounded w-md h-md" />
                {block.data.caption && <p className="text-sm text-gray-500">{block.data.caption}</p>}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
