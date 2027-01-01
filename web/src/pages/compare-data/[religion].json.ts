import type { APIRoute } from "astro";
import { getComparisonReligions, getReligionComparison } from "@/lib/comparisons";

export const getStaticPaths = () =>
  getComparisonReligions().map((r) => ({ params: { religion: r.key }, props: { page: r.page } }));

export const GET: APIRoute<{ page: string }> = ({ props }) =>
  Response.json(getReligionComparison(props.page));
