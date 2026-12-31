import { Download } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { readCutDownloads } from "@/lib/cut-downloads"

const when = (iso: string) => new Date(iso).toLocaleString("ru-RU", { timeZone: "Europe/Berlin", dateStyle: "short", timeStyle: "short" })
const dayName = (day: string) => day.split("-").reverse().join(".")

/** Downloads of LinArt Cut, for the owner. */
export async function CutDownloadsCard() {
  const d = await readCutDownloads()
  const most = Math.max(1, ...d.days.map((x) => x.setup + x.archive))
  return (
    <Card className="glass-card" data-testid="cut-downloads">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" aria-hidden />
          Скачивания LinArt Cut
        </CardTitle>
        <CardDescription>
          {d.readAt ? `Считает GitHub. Обновлено: ${when(d.readAt)}` : "Пока нет данных."}
          {!d.live && " GitHub сейчас не отвечает, показаны последние числа."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["Всего", d.total.setup + d.total.archive],
            ["Установщик", d.total.setup],
            ["Архив zip", d.total.archive],
          ].map(([name, n]) => (
            <div key={name}>
              <div className="text-3xl font-bold">{n}</div>
              <p className="text-sm text-muted-foreground">{name}</p>
            </div>
          ))}
        </div>
        {d.days.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Новые за день</p>
            {d.days.slice(0, 30).map((x) => (
              <div key={x.day} className="grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-sm">
                <span className="text-muted-foreground">{dayName(x.day)}</span>
                <span className="h-2 rounded bg-primary" style={{ width: `${((x.setup + x.archive) / most) * 100}%` }} />
                <span className="text-right font-medium">{x.setup + x.archive}</span>
              </div>
            ))}
          </div>
        )}
        {d.versions.length > 1 && (
          <div className="space-y-1 text-sm">
            <p className="font-medium">По версиям</p>
            {d.versions.map((v) => (
              <div key={v.tag} className="flex justify-between">
                <span className="text-muted-foreground">{v.tag}</span>
                <span className="font-medium">{v.setup + v.archive}</span>
              </div>
            ))}
          </div>
        )}
        <p className="text-xs text-muted-foreground">Это число загрузок, а не людей: повторные и проверочные загрузки тоже считаются. О посетителях ничего не сохраняется.</p>
      </CardContent>
    </Card>
  )
}
