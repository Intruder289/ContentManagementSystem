"use client";
import { useEffect, useRef, useState } from "react";
import { Modal } from "@/components/modal";
import { useRouter } from "next/navigation";

export default function EditorClient({ id }: { id: string }) {
  const editorRef = useRef<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"success" | "error">("success");
  const [statusMessage, setStatusMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const Header = (await import("@editorjs/header")).default;
      const Paragraph = (await import("@editorjs/paragraph")).default;
      const List = (await import("@editorjs/list")).default;
      const Quote = (await import("@editorjs/quote")).default;
      const ImageTool = (await import("@editorjs/image")).default;
      const Code = (await import("@editorjs/code")).default;
      const Table = (await import("@editorjs/table")).default;
      const EditorJS = (await import("@editorjs/editorjs")).default;

      // Fetch existing content
      const res = await fetch(`/api/blocks?documentId=${id}`);
      const existing = await res.json();

      const editor = new EditorJS({
        holder: "editor",
        tools: {
          header: Header,
          code: Code,
          table: Table,
          paragraph: Paragraph,
          list: List,
          quote: Quote,
          image: {
            class: ImageTool,
            config: {
              endpoints: {
                byFile: "/api/upload/image", // handle file upload
                byUrl: "/api/upload/byUrl", // handle URL import
              },
            },
          },
        },

        data: existing?.content || undefined,
      });

      editorRef.current = editor;
    })();

    return () => editorRef.current?.destroy();
  }, [id]);

  const handleSave = async () => {
    try {
      const data = await editorRef.current.save();
      const res = await fetch(`/api/blocks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId: id, content: data }),
      });

      if (!res.ok) throw new Error("Failed to save");

      setSaveStatus("success");
      setStatusMessage("Document saved successfully!");
      setIsOpen(true);
    } catch (error) {
      setSaveStatus("error");
      setStatusMessage("Failed to save document. Please try again.");
      setIsOpen(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-4">Document Editor</h1>
      <div id="editor" className="border p-4 rounded-lg min-h-[400px]" />
      <div className="flex justify-end gap-2">
        <button
          onClick={handleSave}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save
        </button>
        <button
          onClick={() => router.push("/dashboard/view/" + id)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Preview
        </button>
      </div>
      <Modal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        status={saveStatus}
        message={statusMessage}
      />
    </div>
  );
}
