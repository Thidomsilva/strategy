
import Link from "next/link";
import { Home, Target, Gauge, ListChecks, Map, ListTodo, Users, Settings, BookOpen, BarChart3, Library, Search, Gem } from "lucide-react";
import { Icons } from "./icons";

export default function Sidebar() {
  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Icons.logo className="h-6 w-6" />
            <span className="">EstratégiaBSC</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Home className="h-4 w-4" />
              Dashboard
            </Link>
             <Link
              href="/fundamentos"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Library className="h-4 w-4" />
              Fundamentos
            </Link>
             <Link
              href="/analise-swot"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Search className="h-4 w-4" />
              Análise SWOT
            </Link>
            <Link
              href="/objetivos"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Target className="h-4 w-4" />
              Objetivos BSC
            </Link>
            <Link
              href="/indicadores"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Gauge className="h-4 w-4" />
              Indicadores
            </Link>
             <Link
              href="/planos-de-acao"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <ListTodo className="h-4 w-4" />
              Planos de Ação
            </Link>
            <Link
              href="/metas"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <BarChart3 className="h-4 w-4" />
              Metas
            </Link>
             <Link
              href="/mapa-estrategico"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Map className="h-4 w-4" />
              Mapa Estratégico
            </Link>
             <Link
              href="/equipe"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <Users className="h-4 w-4" />
              Equipe
            </Link>
          </nav>
        </div>
        <div className="mt-auto p-4">
           <nav className="grid items-start px-2 text-sm font-medium lg:px-0">
             <Link
                href="/manual"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <BookOpen className="h-4 w-4" />
                Manual do Sistema
              </Link>
              <Link
                href="/configuracoes"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Settings className="h-4 w-4" />
                Configurações
              </Link>
           </nav>
        </div>
      </div>
    </div>
  );
}
