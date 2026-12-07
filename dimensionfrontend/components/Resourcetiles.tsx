"use client";

import { useQueryState } from "nuqs";
import { Trash2 } from "lucide-react";
import { useDeleteResource } from "@/hooks/apihooks";
import { Button } from "@/components/ui/button";

interface ResourcetilesProps {
  resourceName: string;
  resourceId: string;
}

const Resourcetiles = ({ resourceName, resourceId }: ResourcetilesProps) => {
  const [, setResourceId] = useQueryState("resourceId");
  const [, setTab] = useQueryState("tab");
  const deleteResource = useDeleteResource();

  return (
    <div className="group relative">
      <Button
        type="button"
        variant="outline"
        title={resourceName}
        className="max-w-[7rem] justify-start gap-2 rounded-lg p-1 pr-8 text-left"
        onClick={() => {
          setResourceId(resourceId);
          setTab("document");
        }}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-700">
          {resourceName.charAt(0).toUpperCase()}
        </span>
        <span className="truncate text-xs font-medium">{resourceName}</span>
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        aria-label={`Delete ${resourceName}`}
        title={`Delete ${resourceName}`}
        disabled={deleteResource.isPending}
        className="absolute right-1 top-1/2 -translate-y-1/2 text-slate-500 opacity-100 hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        onClick={(event) => {
          event.stopPropagation();
          deleteResource.mutate(resourceId, {
            onSuccess: () => setResourceId((selectedId) =>
              selectedId === resourceId ? null : selectedId,
            ),
          });
        }}
      >
        <Trash2 aria-hidden="true" />
      </Button>
    </div>
  );
};

export default Resourcetiles;
