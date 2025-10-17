import * as React from "react";

export function Button({ className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={
        "px-4 py-2 rounded-2xl shadow hover:shadow-md transition font-semibold border border-yellow-300 bg-yellow-200 " +
        className
      }
      {...props}
    />
  );
}
