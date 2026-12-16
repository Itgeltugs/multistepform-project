import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { CloudyIcon } from "lucide-react";

export function EmptyOutline() {
  return (
    <Empty className="border border-dashed">
      <img src="./AvatarPreview.png" alt="" />
      <EmptyHeader>
        {/* <EmptyMedia variant="icon">
          <CloudyIcon />
        </EmptyMedia> */}
        <EmptyTitle>Click to upload or drag and drop</EmptyTitle>
        <EmptyDescription>PNG, JPG, or WEBP up to 5MB</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Upload Files
        </Button>
      </EmptyContent>
    </Empty>
  );
}
