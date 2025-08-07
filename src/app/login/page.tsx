'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Lock, Eye, EyeOff, Loader2, Terminal } from 'lucide-react';
import { StrategyLogo } from '@/components/logo';
import { seedDatabase } from '@/lib/firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedingError, setSeedingError] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const handleSeed = async () => {
    setIsSeeding(true);
    setSeedingError(null);
    try {
      await seedDatabase();
      toast({
        title: 'Sucesso!',
        description: 'O banco de dados foi populado com os dados iniciais. Você já pode entrar.',
        variant: 'default',
      });
    } catch (error: any) {
      console.error("Erro ao popular o banco de dados:", error);
      
      let errorMessage = 'Ocorreu um erro desconhecido. Verifique o console para mais detalhes.';
      if (typeof error.message === 'string') {
        if (error.message.includes('permission-denied') || error.message.includes('failed-precondition') || error.message.includes('PERMISSION_DENIED') || error.message.includes('NOT_FOUND')) {
            errorMessage = "A API do Cloud Firestore não foi habilitada neste projeto ou está desativada. Por favor, visite o console do Google Cloud para habilitar a API do Firestore para o projeto 'strategy-bsc' e tente novamente. Se você acabou de habilitar, aguarde alguns minutos para que a alteração seja propagada. O link direto para habilitar é: https://console.developers.google.com/apis/api/firestore.googleapis.com/overview?project=strategy-bsc";
        } else if (error.message.includes('O banco de dados já foi populado com os dados iniciais.')) {
            errorMessage = 'O banco de dados já foi populado anteriormente. Não é necessário fazer isso de novo.';
        } else {
            errorMessage = error.message;
        }
      }
      
      setSeedingError(errorMessage);
      
      toast({
        title: 'Erro ao Popular o Banco',
        description: errorMessage,
        variant: 'destructive',
        duration: 15000,
      });
    } finally {
        setIsSeeding(false);
    }
  };
  
  const handleLogin = () => {
    // Em um app real, aqui teria a lógica de autenticação.
    // Por enquanto, apenas redirecionamos para o dashboard.
    router.push('/dashboard');
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen w-full">
      <div className="flex items-center justify-center bg-gradient-to-br from-cyan-400 to-blue-800 p-8">
        <Card className="w-full max-w-sm shadow-2xl">
          <CardContent className="p-8 space-y-6">
            <div className="flex justify-center mb-6">
               <StrategyLogo className="h-10 text-gray-800" />
            </div>
            
            <div className="text-center">
                <p className="text-muted-foreground">Acesse sua conta para continuar</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <div className="relative">
                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="seu@email.com" className="pl-10" defaultValue="usuario@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Digite sua senha"
                        className="pl-10 pr-10"
                        defaultValue="123456"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                </div>
              </div>
            </div>

            <Button className="w-full" size="lg" onClick={handleLogin}>Entrar</Button>
            
             <div className="text-center text-xs text-muted-foreground pt-4 space-y-2">
                <p>É a sua primeira vez? Popule o banco de dados antes de entrar.</p>
                <Button variant="link" onClick={handleSeed} className="text-xs h-auto" disabled={isSeeding}>
                    {isSeeding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    {isSeeding ? 'Populando...' : 'Popular Banco de Dados'}
                </Button>
                 {seedingError && (
                    <Alert variant="destructive" className="text-left">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Ação Necessária</AlertTitle>
                        <AlertDescription>
                            {seedingError}
                        </AlertDescription>
                    </Alert>
                )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="hidden md:flex flex-col items-center justify-center bg-white p-8">
        <div className="text-center">
            <StrategyLogo className="h-16 text-gray-800" />
            <p className="mt-4 text-lg text-muted-foreground max-w-sm">
                Transformando estratégias em resultados mensuráveis através da metodologia Balanced Scorecard
            </p>
        </div>
      </div>
    </div>
  );
}
