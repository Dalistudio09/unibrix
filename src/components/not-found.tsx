import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <title>Такой страницы нет — Unibrix</title>
      <meta name="robots" content="noindex" />
      <p className="font-mono text-[13px] font-medium text-brand">404</p>
      <h1 className="mt-3 max-w-md font-display text-[32px] font-bold text-ink">Такой страницы нет</h1>
      <p className="mt-3 max-w-md text-ink-muted">Вернитесь на главную или напишите нам.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/">На главную</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/contacts">Контакты</Link>
        </Button>
      </div>
    </main>
  );
}
