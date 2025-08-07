

import { getPerspectives } from "@/lib/firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StrategicMap from "@/components/strategic-map";
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Objective } from '@/lib/types';
import AddRelationForm from "./add-relation-form";


export default async function StrategicMapPage() {
  const perspectives = await getPerspectives();
  const allObjectives = perspectives.flatMap(p => p.objectives);

  return (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Mapa Estratégico</CardTitle>
                <CardDescription>
                    Visualize a relação de causa e efeito entre os objetivos estratégicos.
                </CardDescription>
            </div>
            <AddRelationForm objectives={allObjectives} />
        </CardHeader>
        <CardContent>
             <StrategicMap perspectives={perspectives} />
        </CardContent>
    </Card>
  );
}
