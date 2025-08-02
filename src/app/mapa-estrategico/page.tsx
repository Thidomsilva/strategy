import { getOrganizationData } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StrategicMap from "@/components/strategic-map";

export default function StrategicMapPage() {
  const data = getOrganizationData();

  return (
    <Card>
        <CardHeader>
            <CardTitle>Mapa Estratégico</CardTitle>
            <CardDescription>
                Visualize a relação de causa e efeito entre os objetivos estratégicos nas diferentes perspectivas do BSC.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <StrategicMap perspectives={data.perspectives} />
        </CardContent>
    </Card>
  );
}
