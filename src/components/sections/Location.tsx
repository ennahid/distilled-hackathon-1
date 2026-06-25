import Panel from "@/components/Panel";
import TableRow from "@/components/TableRow";

const counties = [
  "Antrim",
  "Armagh",
  "Down",
  "Dublin",
  "Cork",
  "Galway",
  "Tyrone",
];

const areas = [
  "Annacloy",
  "Ardglass",
  "Ballynahinch",
  "Banbridge",
  "Castlewellan",
  "Downpatrick",
  "Newcastle",
];

export default function Location() {
  return (
    <Panel title="Location" bodyClassName="p-0">
      <TableRow label="County:">
        <select className="adv-select w-[280px]" defaultValue="Down">
          {counties.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </TableRow>

      <TableRow label="Area:" last>
        <select className="adv-select w-[280px]" defaultValue="Annacloy">
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </TableRow>
    </Panel>
  );
}
