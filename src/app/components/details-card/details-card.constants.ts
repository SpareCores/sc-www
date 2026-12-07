export interface DetailsCardIcon {
  className: string;
  label: string;
}

export const DETAILS_CARD_ICONS = new Map<string, DetailsCardIcon>([
  ["check", { className: "text-emerald-400", label: "Yes" }],
  ["x", { className: "text-white", label: "No" }],
  ["circle-check-big", { className: "text-emerald-400", label: "Active" }],
  ["circle-x", { className: "text-red-500", label: "Inactive" }],
]);
