import React, { useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToParentElement } from "@dnd-kit/modifiers";

import initialImages from "./photos.json";

/* ---------------- ITEM ---------------- */

function SortableItem({ id, url }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="
        relative
        aspect-square
        overflow-hidden
        bg-black
        cursor-grab
        active:cursor-grabbing
      "
    >
      <img
        src={url}
        alt="Instagram post"
        loading="lazy"
        draggable={false}
        referrerPolicy="no-referrer"
        onError={(e) => (e.currentTarget.src = '/fallback.jpg')}
        className="
          w-full h-full
          object-cover
          transition-transform
          duration-300
          group-hover:scale-105
          border border-[#ffffff60]
        "
      />
    </div>
  );
}

/* ---------------- GALLERY ---------------- */

export default function SortableGallery() {
  const [items, setItems] = useState(
    initialImages.filter((img) => img.url)
  );

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;

    setItems((prev) => {
      const oldIndex = prev.findIndex((i) => i.id === active.id);
      const newIndex = prev.findIndex((i) => i.id === over.id);

      const updated = [...prev];
      const [moved] = updated.splice(oldIndex, 1);
      updated.splice(newIndex, 0, moved);

      return updated;
    });
  };

  return (
    <section className="py-12">
      <div className="max-w-5xl mx-auto px-1 overflow-hidden">

        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToParentElement]}
        >
          <SortableContext
            items={items.map((i) => i.id)}
            strategy={rectSortingStrategy}
          >
            {/* INSTAGRAM GRID */}
            <div className="grid grid-cols-3 gap-[2px]">
              {items.map((img) => (
                <SortableItem
                  key={img.id}
                  id={img.id}
                  url={img.url}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

      </div>
    </section>
  );
}
