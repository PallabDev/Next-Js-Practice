import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDot, Command, ChevronRight } from "lucide-react";

export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-2xl mx-auto py-6 animate-in fade-in duration-500">
      <div className="space-y-2 border-b border-border pb-4">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">[ 02 / DESIGN PHILOSOPHY ]</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground uppercase">Structural Focus</h1>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Aura is built on the strict grid discipline of Swiss typographic design—eliminating visual decoration to optimize task clarity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Card className="border-border">
          <CardHeader className="p-4 flex flex-row items-center space-x-3 space-y-0 pb-2">
            <div className="p-2 bg-foreground text-background rounded-sm animate-pulse">
              <Command className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold uppercase tracking-tight">Monochromatic Grid System</CardTitle>
              <CardDescription className="text-[10px] font-mono uppercase">Absolute Zero Decoration</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
            By stripping away shadows, gradients, and rounded edges, Aura creates a workspace with zero cognitive overhead. Layout items align to strict grids, allowing checklists to remain clean, stark, and scannable.
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="p-4 flex flex-row items-center space-x-3 space-y-0 pb-2">
            <div className="p-2 bg-foreground text-background rounded-sm">
              <CircleDot className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold uppercase tracking-tight">Optimized Reactivity</CardTitle>
              <CardDescription className="text-[10px] font-mono uppercase">Immediate Client Mutations</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
            Every checklist interaction (creating, editing, deleting, or checking off items) processes locally instantly. Data synchronization occurs silently in the background, ensuring you never wait on network requests.
          </CardContent>
        </Card>
      </div>

      <div className="pt-4">
        <details className="group border border-border rounded-sm bg-muted/40 p-4 transition-all [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between font-bold text-[10px] font-mono text-muted-foreground uppercase tracking-wider cursor-pointer select-none">
            <span>System Architecture Specifications (Expand)</span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-open:rotate-90 text-muted-foreground" />
          </summary>
          
          <div className="mt-4 pt-4 border-t border-border space-y-3 text-[11px] font-mono text-slate-700 leading-relaxed animate-in fade-in duration-300">
            <p>
              <strong>SSG (Static Site Generation):</strong> The About and Landing pages are built at compile-time as flat HTML files, using <code>export const dynamic = "force-static"</code>.
            </p>
            <p>
              <strong>SSR (Server-Side Rendering):</strong> The Task Board (<code>/todos</code>) and Overview (<code>/dashboard</code>) fetch user records dynamically on the server on every request.
            </p>
            <p>
              <strong>ISR (Incremental Static Regeneration):</strong> The Public Stats page (<code>/stats</code>) uses <code>export const revalidate = 60</code> to serve cached public metrics.
            </p>
            <p>
              <strong>CSR (Client-Side Rendering):</strong> The Instant Task Search (<code>/todos/client-search</code>) queries <code>/api/todos/*</code> and renders client-side using React hooks.
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
