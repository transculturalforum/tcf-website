import { tableFeatures, useTable, type ColumnDef } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Culture } from "@/lib/cultures";
import { CompareBox } from "./CompareBox";

const features = tableFeatures({});

const fact = (key: string, header: string): ColumnDef<typeof features, Culture> => ({
  id: key,
  header,
  cell: ({ row }) => (
    <span
      className="[&_a]:text-link [&_a]:underline"
      dangerouslySetInnerHTML={{
        __html: row.original.facts.find((f) => f.key === key)?.html ?? "",
      }}
    />
  ),
});

export function GlanceTable({
  cultures,
  regionLabel,
  onOpen,
}: {
  cultures: Culture[];
  regionLabel: (region: string) => string;
  onOpen: (id: string) => void;
}) {
  const columns: ColumnDef<typeof features, Culture>[] = [
    {
      id: "culture",
      header: "Culture",
      cell: ({ row: { original: c } }) => (
        <>
          <button
            type="button"
            className="min-h-9 cursor-pointer text-left font-semibold text-link underline"
            onClick={() => onOpen(c.id)}
          >
            {c.name}
          </button>
          <span className="block text-xs text-muted-foreground">
            {c.regions.map(regionLabel).join(" · ")} · {c.subregion}
          </span>
        </>
      ),
    },
    fact("location", "Location"),
    fact("population", "Population"),
    fact("languages", "Languages"),
    fact("faiths", "Main faiths"),
    fact("festival", "Key festivals"),
    {
      id: "compare",
      header: "Compare",
      cell: ({ row }) => <CompareBox id={row.original.id} name={row.original.name} />,
    },
  ];
  const table = useTable({ features, columns, data: cultures });
  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((group) => (
          <TableRow key={group.id}>
            {group.headers.map((header) => (
              <TableHead key={header.id}>
                <table.FlexRender header={header} />
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getAllCells().map((cell) => (
              <TableCell key={cell.id} className="min-w-36 align-top whitespace-normal">
                <table.FlexRender cell={cell} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
