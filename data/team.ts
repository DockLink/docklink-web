// Confirmed by the owner 7 Dec 2026: only the CEO is listed.
// Add a `bio` (one or two sentences) when there is one. Add `photo` (a path under public/about/, square, at least 400px) once a real photo
// exists; until then the card shows initials. `linkedin` shows only when filled in.

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  linkedin?: string;
};

export const team: TeamMember[] = [
  {
    name: "Tharindu Dayawansha",
    role: "CEO",
  },
];

/** "Nuwan Samarasinghe" → "NS" */
export function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
