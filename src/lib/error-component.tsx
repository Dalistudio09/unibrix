import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#0A0A0A] px-6 text-center text-[#F5F5F5]">
      <span className="text-[#FF8B7A]" aria-hidden="true">
        <TriangleAlert className="size-10" strokeWidth={2} />
      </span>
      <h1 className="text-lg font-semibold">Что-то пошло не так</h1>
      <p className="max-w-md text-sm break-words text-[#B0B0B0]">
        {error instanceof Error ? error.message : "Произошла ошибка. Обновите страницу."}
      </p>
    </main>
  );
}
