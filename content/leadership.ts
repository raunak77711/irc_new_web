import type { Leadership, Post } from "@/types/content";

/*
 * Names and photographs have not been supplied. Set `person` once each
 * appointment is confirmed:
 *
 *   person: {
 *     name: "…",
 *     bio: "…",
 *     photo: { src: "/images/people/….webp", width: 900, height: 1125, alt: "Portrait of …" },
 *   }
 *
 * Additional Wing Board Members (up to two per board) can be appended to a
 * board with role "Wing Board Member".
 */

const board = (): Post[] => [
  {
    role: "Chairperson",
    duty: "Leads the Wing Board, presides over all wing meetings, and represents the wing to the R&D Supervisor.",
    person: null,
  },
  {
    role: "Vice-Chairperson",
    duty: "Assists the Chairperson, acts in their absence, and oversees coordination within the wing.",
    person: null,
  },
  {
    role: "Wing Secretary",
    duty: "Maintains the wing’s records, including meeting minutes, attendance, member registers, and correspondence.",
    person: null,
  },
];

export const leadership: Leadership = {
  supervisor: {
    role: "R&D Supervisor",
    duty: "A core member of the Research and Development Department, assigned by the R&D Committee to supervise and monitor the IRC.",
    person: null,
  },
  boards: {
    "research-innovation": board(),
    "research-engagement": board(),
  },
  units: {
    events: { role: "Leader, Research Events Unit", person: null },
    outreach: { role: "Leader, Research Promotion and Outreach Unit", person: null },
  },
};
