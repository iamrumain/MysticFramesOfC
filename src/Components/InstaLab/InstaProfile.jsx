import React from "react";


export default function InstaProfile() {
  return (
    <section className="flex justify-center py-10">
     
        <img
         
          src="/public/pic.jpg"
          alt="Instagram profile"
          className="
            w-42 h-42
            rounded-full
            object-cover
            ring-2 ring-blue-500/40
            shadow-lg
          "
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.target.src = "/fallback-profile.jpg";
          }}
        />
   
    </section>
  );
}
