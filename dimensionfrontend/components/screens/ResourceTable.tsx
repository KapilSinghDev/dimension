"use client";

import React from "react";
import { useGetResourceByProject } from "@/hooks/apihooks";
import { ResourceResponse } from "@/lib/response.types";
import { useQueryState } from "nuqs";
import Resourcetiles from "@/components/Resourcetiles";

const ResourceTable = () => {
  const [projectId] = useQueryState("project");
  const { data, isLoading, isError } = useGetResourceByProject(
    projectId as string,
  );

  const resourceList: ResourceResponse[] = data?.data ?? [];
  const tiles = resourceList.slice(0, 10);

  return (
    <section className="w-full p-1">
      {isLoading && (
        <div className="flex flex-wrap gap-2" aria-busy="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-12 w-36 rounded-xl bg-slate-100 motion-safe:animate-pulse"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-100">
          We couldn’t load the resources. Refresh the page to try again.
        </div>
      )}

      {!isLoading && !isError && tiles.length === 0 && (
        <div className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500 ring-1 ring-inset ring-slate-200">
          No resources yet. Documents added to this project will show up here.
        </div>
      )}

      {!isLoading && !isError && tiles.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {tiles.map((item) => {
            const name = item.resource_name || "Untitled";

            return (
              <li key={item.resource_id}>
                <Resourcetiles
                  resourceName={name}
                  resourceId={item.resource_id}
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default ResourceTable;
