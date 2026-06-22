import React from "react";
import type { Tag } from "./TagList";

function ViewPage({ tag }: { tag: Tag }) {
  return (
    <div className="grid gap-5 border-t border-neutral-700 pt-5 text-white sm:grid-cols-2">
      <div><p className="mb-1 text-xs text-neutral-500">Tag Name</p><p className="font-semibold">{tag.name}</p></div>
      <div><p className="mb-1 text-xs text-neutral-500">Created Date</p><p className="font-semibold">{tag.createdDate}</p></div>
    </div>
  );
}

export default ViewPage;
