
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";

export function TermsCard() {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Info className="h-5 w-5 text-primary" />
        <CardTitle className="text-lg text-primary font-headline">Terms & Conditions</CardTitle>
      </CardHeader>
      <CardContent className="text-sm space-y-3 text-muted-foreground leading-relaxed">
        <p>• Confirmation via Instagram or Phone will be made within <strong>48 hours</strong>.</p>
        <p>• Delivery is exclusively handled via <strong>ZR EXPRESS</strong>. Payment methods: Payment on delivery, CCP, or Baridi Mob.</p>
        <p>• Returns or exchanges are only accepted for <strong>manufacturing defects or size issues</strong> within 24 hours of receipt. No refunds.</p>
      </CardContent>
    </Card>
  );
}
