"use server";
import EditorClient from './EditorClient'; 
export default async function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Await the ENTIRE params object to unwrap it
  const resolvedParams = await params;
  
  // 2. Now access the 'id' property from the resolved object
  const id = resolvedParams.id;
  return <EditorClient id={id} />
}
