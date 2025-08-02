
'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Home,
  Target,
  BarChart3,
  Gauge,
  Menu,
  Map,
  ListTodo,
  Users,
  Settings,
  BookOpen
} from "lucide-react";
import { Icons } from "./icons";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/mapa-estrategico': 'Mapa Estratégico',
    '/objetivos': 'Estratégia',
    '/indicadores': 'Indicadores',
    '/planos-de-acao': 'Planos de Ação',
    '/metas': 'Metas',
    '/equipe': 'Equipe',
    '/manual': 'Manual do Sistema',
    '/configuracoes': 'Configurações',
};


export default function Header() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || 'Dashboard';

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Abrir menu de navegação</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col">
          <nav className="grid gap-2 text-lg font-medium">
            <Link
              href="#"
              className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
              <Icons.logo className="h-6 w-6" />
              <span className="">EstratégiaBSC</span>
            </Link>
            <Link
              href="/dashboard"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <Home className="h-5 w-5" />
              Dashboard
            </Link>
            <Link
              href="/mapa-estrategico"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <Map className="h-5 w-5" />
              Mapa Estratégico
            </Link>
            <Link
              href="/objetivos"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <Target className="h-5 w-5" />
              Estratégia
            </Link>
            <Link
              href="/indicadores"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <Gauge className="h-5 w-5" />
              Indicadores
            </Link>
            <Link
              href="/planos-de-acao"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <ListTodo className="h-5 w-5" />
              Planos de Ação
            </Link>
            <Link
              href="/metas"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <BarChart3 className="h-5 w-5" />
              Metas
            </Link>
            <Link
              href="/equipe"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <Users className="h-5 w-5" />
              Equipe
            </Link>
            <Link
              href="/manual"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <BookOpen className="h-5 w-5" />
              Manual do Sistema
            </Link>
            <Link
              href="/configuracoes"
              className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              <Settings className="h-5 w-5" />
              Configurações
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      <div className="w-full flex-1">
        <h1 className="text-lg font-semibold md:text-2xl">{title}</h1>
      </div>
    </header>
  );
}
