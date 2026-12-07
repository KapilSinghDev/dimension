"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import ToolbarButton from "./Toolbarbutton";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  List,
  ListOrdered,
  Heading2,
  Heading1,
  LinkIcon,
  ImageIcon,
  Quote,
  Code,
  Undo,
  Redo,
} from "lucide-react";
import { File } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useCreateResource, useUpdateResource } from "@/hooks/apihooks";
import { UpdateResourcePayload } from "@/lib/types";
import { useQueryState } from "nuqs";
import { useQuery } from "@tanstack/react-query";
interface resourceProps {
  resource_name?: string;
  resource_content?: string;
}
const Tiptap = ({ resource_name, resource_content }: resourceProps) => {
  const createIssue = useCreateResource();
  const [resourcePayload, setResourcePayload] = useState<UpdateResourcePayload>(
    () => ({
      resource_content: "",
      resource_name: "",
      resource_image: null,
      project_id: "",
    }),
  );

  const isFirstRender = useRef(true);
  const [resourceId, setResourceId] = useQueryState("resourceId");
  const resourceRef = useRef(resourceId);
  const updateResource = useUpdateResource();
  const [projectId] = useQueryState("project");
  console.log("the project id ", projectId);
  const [newDocument, setNewDocument] = useState<boolean>(
    resourceId === null ? true : false,
  );
  console.log("this is new document", newDocument);
  const lastSavedPayload = useRef<any>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const isEmpty =
      !resourcePayload.resource_content?.replace(/<[^>]*>/g, "").trim() &&
      !resourcePayload.resource_name?.trim() &&
      !resourcePayload.resource_image;

    if (isEmpty) return;

    const payload = {
      ...resourcePayload,
      resource_name:
        resourcePayload.resource_name || resource_name || "Untitled",
      project_id: projectId as string,
    };

    if (JSON.stringify(payload) === JSON.stringify(lastSavedPayload.current)) {
      return;
    }

    const timer = setTimeout(() => {
      if (!resourceRef.current && newDocument === true) {
        // console.log("the updated payload  ", payload);
        createIssue.mutate(
          { payload },
          {
            onSuccess: (data) => {
              const newId = data.data.resource_id;
              resourceRef.current = newId;
              setResourceId(newId);
              setNewDocument(false);
              lastSavedPayload.current = payload;
            },
          },
        );
      } else if (resourceRef.current && newDocument === false) {
        console.log("updating resource condition");
        updateResource.mutate(
          { resourceId: resourceRef.current, payload },
          {
            onSuccess: () => {
              // 3. Mark this exact payload as saved
              lastSavedPayload.current = payload;
            },
          },
        );
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [resourcePayload]); // Only depend on resourcePayload
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-500 underline cursor-pointer",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-md max-w-full",
        },
      }),
      Placeholder.configure({
        placeholder: "Start writing...",
      }),
    ],
    content: resource_content || resourcePayload.resource_content || "",
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setResourcePayload((prev) => ({
        ...prev,
        resource_content: editor.getHTML(),
      }));
    },
    editorProps: {
      attributes: {
        class:
          "tiptap prose prose-sm focus:outline-none min-h-32 max-w-none p-3",
      },
    },
  });
  // Add this useEffect inside your Tiptap component
  useEffect(() => {
    if (editor && resource_content) {
      // Only update if the content is different to prevent cursor jumps
      const currentHTML = editor.getHTML();
      if (currentHTML !== resource_content) {
        editor.commands.setContent(resource_content);
      }
    }
  }, [resource_content, editor]);
  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor]);

  const addImage = useCallback(() => {
    if (!editor) return;
    const url = window.prompt("Image URL");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  if (!editor) return null;

  const handleSave = () => {
    const html = editor.getHTML();

    const payload = {
      ...resourcePayload,
      resource_content: html,
    };

    setResourcePayload(payload);
    createIssue.mutate({ payload });
  };
  return (
    <div className="mt-2 rounded-sm w-full p-10">
      <div className="flex w-full flex-col gap-6">
        <div className="flex items-center gap-3">
          <File size={20} className="text-muted-foreground" />
          <Textarea
            placeholder="Untitled"
            className="min-h-0 w-full resize-none border-0 bg-transparent p-0 text-[24px] font-light leading-tight tracking-tight text-foreground placeholder:text-muted-foreground/40 focus-visible:ring-0 focus-visible:ring-offset-0 outline-none md:text-[36px]"
            rows={1}
            onBlur={(e) =>
              setResourcePayload((prev) => ({
                ...prev,
                ["resource_name"]: e.target.value,
              }))
            }
            defaultValue={resource_name}
          />
        </div>
        <div className="pl-0">
          <EditorContent editor={editor} />
          {/* <button onClick={handleSave}>save</button> */}
        </div>
      </div>
    </div>
  );
};

export default Tiptap;
