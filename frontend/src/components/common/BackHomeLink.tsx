import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type BackTarget = { to: string; label: string };

const destinations: Record<string, BackTarget> = {
  "/lab": { to: "/explore", label: "العودة إلى الأدوات" },
  "/periodic-table": { to: "/explore", label: "العودة إلى الأدوات" },
  "/chemistry-history": { to: "/explore", label: "العودة إلى الأدوات" },
  "/what-if": { to: "/explore", label: "العودة إلى الأدوات" },
  "/what-if-element": { to: "/explore", label: "العودة إلى الأدوات" },
  "/daily-challenge": { to: "/explore", label: "العودة إلى الأدوات" },
  "/flashcards": { to: "/explore", label: "العودة إلى الأدوات" },
  "/practice-hub": { to: "/explore", label: "العودة إلى الأدوات" },
  "/learning-hub": { to: "/explore", label: "العودة إلى الأدوات" },
  "/tests": { to: "/practice-hub", label: "العودة إلى التدريب والاختبارات" },
  "/problem-arena": { to: "/practice-hub", label: "العودة إلى التدريب والاختبارات" },
  "/progress": { to: "/learning-hub", label: "العودة إلى تقدمي وإنجازاتي" },
  "/achievements": { to: "/learning-hub", label: "العودة إلى تقدمي وإنجازاتي" },
};

export function BackHomeLink({ to, label }: { to?: string; label?: string } = {}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const target = destinations[pathname] ?? { to: "/", label: "العودة إلى الرئيسية" };

  return (
    <Button asChild variant="soft" size="touch">
      <Link to={(to ?? target.to) as never}>
        <ArrowRight />
        {label ?? target.label}
      </Link>
    </Button>
  );
}
