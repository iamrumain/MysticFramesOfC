import React, { useState } from "react";
import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";





import initialImages from "./photos.json";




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
        group
        relative
        aspect-square
        rounded-xl
        overflow-hidden
        bg-black
        cursor-grab
        active:cursor-grabbing
        shadow-lg
        
        "
    >
      <img
        src={url}
        alt=""
        className="
          w-full h-full
          object-cover
          transition-transform
          duration-300
          group-hover:scale-105
          rounded-xl
          border-1 border-sky-500
        "
        draggable={false}
      />
    </div>
  );
}

export default function SortableGallery() {
  const [items, setItems] = useState(initialImages);

  const handleDragEnd = (event) => {
    const { active, over } = event;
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
    <section className="py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto overflow-hidden">

        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((img) => (
                <SortableItem key={img.id} id={img.id} url={img.url} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </section>
  );
}
