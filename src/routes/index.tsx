import { createFileRoute } from "@tanstack/react-router";
import { PracticeDesk } from "@/components/practice-desk";

export const Route = createFileRoute("/")({ component: PracticeDesk });
