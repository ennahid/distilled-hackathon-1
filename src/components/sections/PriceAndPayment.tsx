import Panel from "@/components/Panel";
import TableRow from "@/components/TableRow";
import Checkbox from "@/components/Checkbox";

function AskingPriceInput() {
  return (
    <div className="flex w-[340px] items-center rounded-[2px] border border-[#c5cdd5] bg-white px-2 focus-within:border-[#8db3da]">
      <span className="text-[#333]">€</span>
      <input
        type="text"
        className="ml-1 min-w-0 flex-1 bg-transparent py-[6px] text-[13px] text-[#333] outline-none"
      />
    </div>
  );
}

export default function PriceAndPayment() {
  return (
    <Panel title="Price and payment" bodyClassName="p-0">
      <TableRow label="Free item:">
        <input type="checkbox" />
      </TableRow>

      <TableRow label="Asking Price:">
        <AskingPriceInput />
      </TableRow>

      <TableRow label="Set minimum offer:">
        <input type="checkbox" />
      </TableRow>

      <TableRow label="Accept swaps:">
        <input type="checkbox" />
      </TableRow>

      <TableRow label="Payment Accepted:" last>
        <div className="flex flex-wrap items-center gap-y-2">
          <Checkbox label="Cash" defaultChecked />
          <Checkbox label="Paypal" />
          <Checkbox label="Bank Transfer" />
          <Checkbox label="To be arranged" />
        </div>
      </TableRow>
    </Panel>
  );
}
