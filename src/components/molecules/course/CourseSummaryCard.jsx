// import { BookOpen, Clock3, Layers3, PlayCircle } from "lucide-react";
import { Button } from "@/components/atoms/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/atoms/card";
import { formatPrice } from "@/lib/formatPrice";
import { DynamicIcon } from "@/components/atoms/dynamic-icon";

function CourseSummaryCard({ course }) {
  const sections = course.curriculum?.sections ?? [];
  const previewLessons = sections.reduce(
    (total, section) =>
      total + (section.lessons ?? []).filter((lesson) => lesson.isPreview).length,
    0,
  );
  const facts = [
    {
      icon: "layers3",
      label: "Sections",
      value: course.curriculum?.totalSections ?? sections.length,
    },
    {
      icon: "book-open",
      label: "Lessons",
      value: course.curriculum?.totalLessons,
    },
    {
      icon: "clock3",
      label: "Duration",
      value: course.curriculum?.totalDuration,
    },
    {
      icon: "play-circle",
      label: "Preview lessons",
      value: previewLessons,
    },
  ].filter((fact) => fact.value !== null);

  return (
    <Card className="border shadow-sm">
      <CardHeader className="gap-2">
        <p className="text-sm text-muted-foreground">Course price</p>
        <CardTitle className="text-3xl font-black tracking-tight text-primary">
          {formatPrice(course.price) ?? "Price unavailable"}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3">
          {facts.map(({ icon, label, value }) => (
            <li
              key={label}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <DynamicIcon aria-hidden="true" name={icon} className="h-4 w-4" />
                {label}
              </span>
              <span className="font-medium text-foreground">{value}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-3">
        <Button
          type="button"
          size="lg"
          className="w-full"
          nativeButton={false}
          render={<a href="#curriculum" />}
        >
          Explore curriculum
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Browse the course outline before you begin.
        </p>
      </CardFooter>
    </Card>
  );
}

export default CourseSummaryCard;
