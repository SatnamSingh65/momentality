import { familyMembers } from "@/data/family";

export const priorityStyles = {
  High: "bg-red-50 text-red-700 border border-red-100",
  Medium: "bg-yellow-50 text-yellow-700 border border-yellow-100",
  Low: "bg-green-50 text-green-700 border border-green-100",
};

export function getMemberColor(id: string) {
  return familyMembers.find((m) => m.id === id)?.hexColor ?? "#94A3B8";
}

export function getMemberName(id: string) {
  return familyMembers.find((m) => m.id === id)?.firstName ?? id;
}
