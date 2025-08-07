
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Terminal } from 'lucide-react';
import { seedDatabase } from '@/lib/firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function SeedingButton() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedingError, setSeedingError] = useState<string | null>(null);
  const { toast } = useToast();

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
          errorMessage = error.message;
       }
      
      setSeedingError(errorMessage);
      
      toast({
        title: 'Erro ao Popular o Banco',
        description: errorMessage,
        variant: 'destructive',
        duration: 20000,
      });
    } finally {
        setIsSeeding(false);
    }
  };

  return (
    <>
        <Button variant="link" onClick={handleSeed} className="text-xs h-auto p-0" disabled={isSeeding}>
            {isSeeding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {isSeeding ? 'Populando...' : 'Popular Banco de Dados'}
        </Button>
        {seedingError && (
            <Alert variant="destructive" className="text-left mt-4">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Ação Necessária</AlertTitle>
                <AlertDescription>
                    {seedingError}
                </AlertDescription>
            </Alert>
        )}
    </>
  );
}
