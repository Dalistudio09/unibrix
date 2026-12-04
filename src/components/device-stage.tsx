export function DeviceStage() {
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-md sm:h-[420px]" aria-hidden>
      <div className="absolute top-6 right-0 hidden w-[78%] rounded-xl border border-line bg-navy-elevated p-2 shadow-[var(--shadow-navy)] sm:block">
        <div className="flex gap-1 px-1 pb-2">
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-brand" />
        </div>
        <div className="rounded-lg bg-paper p-3">
          <p className="font-display text-sm font-semibold">Запись на сегодня</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-semibold">
            <div className="rounded-md bg-navy-elevated px-2 py-3 text-ink-muted">10:00</div>
            <div className="rounded-md border border-brand bg-brand-soft px-2 py-3 text-ink">12:30</div>
            <div className="rounded-md bg-navy-elevated px-2 py-3 text-ink-muted">15:00</div>
          </div>
          <div className="mt-3 rounded-md bg-brand py-2 text-center text-xs font-semibold text-on-brand">
            Подтвердить
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 w-40 -translate-x-1/2 rounded-[28px] border border-line-strong bg-navy-elevated p-2 shadow-[var(--shadow-brand)] sm:left-2 sm:translate-x-0">
        <div className="rounded-[22px] bg-paper px-3 pt-5 pb-3">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
          <p className="text-xs font-semibold text-brand">Mini App</p>
          <p className="mt-1 font-display text-sm font-semibold leading-tight">Свободные слоты</p>
          <div className="mt-3 space-y-2 text-xs font-semibold">
            <div className="rounded-md bg-navy-elevated px-2 py-2 text-ink-muted">Маникюр · 14:00</div>
            <div className="rounded-md border border-brand bg-brand-soft px-2 py-2 text-ink">Стрижка · 16:30</div>
            <div className="rounded-md bg-navy-elevated px-2 py-2 text-ink-muted">Аренда · 18:00</div>
          </div>
          <div className="mt-3 rounded-md bg-brand py-2 text-center text-xs font-semibold text-on-brand">
            Открыть
          </div>
        </div>
      </div>
    </div>
  );
}
