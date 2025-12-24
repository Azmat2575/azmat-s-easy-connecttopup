import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Globe, Signal } from "lucide-react";

interface CreatePackagePromoProps {
  onCreateClick?: () => void;
}

export function CreatePackagePromo({ onCreateClick }: CreatePackagePromoProps) {
  return (
    <div className="mx-4 mb-4 p-4 rounded-2xl border-2 border-[hsl(38,92%,50%)] bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <div className="w-10 h-10 rounded-full bg-[hsl(142,70%,40%)] flex items-center justify-center">
              <Phone className="h-5 w-5 text-white" />
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-white" />
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
              <Globe className="h-5 w-5 text-white" />
            </div>
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
              <Signal className="h-5 w-5 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-foreground">Make your own package</h3>
            <p className="text-sm text-muted-foreground">Rs. 10 - Rs. 1000 price range.</p>
          </div>
        </div>
        <Button
          onClick={onCreateClick}
          className="bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)] text-white rounded-full px-6"
        >
          Create Now
        </Button>
      </div>
    </div>
  );
}
