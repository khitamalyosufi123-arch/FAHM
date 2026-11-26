import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function BackHomeLink() {
  return (
    <Button asChild variant="soft" size="touch">
      <Link to="/">
        <ArrowRight />
        العودة إلى الرئيسية
      </Link>
    </Button>
  );
}
