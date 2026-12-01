import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ROWS = [
  { ref: "TRX-1042", to: "Ada Obi", date: "1 Dec", status: "Paid", amount: "₦12,500.00" },
  { ref: "TRX-1041", to: "Kofi Boateng", date: "30 Nov", status: "Pending", amount: "₦84,000.00" },
  { ref: "TRX-1040", to: "Tunde Musa", date: "29 Nov", status: "Paid", amount: "₦3,250.00" },
  { ref: "TRX-1039", to: "Fatima Eze", date: "28 Nov", status: "Failed", amount: "₦150,000.00" },
] as const;

const STATUS = {
  Paid: "success",
  Pending: "warning",
  Failed: "destructive",
} as const;

export default function TableDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="w-full max-w-2xl">
        <Table>
          <TableCaption>Your last 4 transfers</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Reference</TableHead>
              <TableHead>Recipient</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row, index) => (
              <TableRow key={row.ref} data-state={index === 1 ? "selected" : undefined}>
                <TableCell className="font-medium">{row.ref}</TableCell>
                <TableCell>{row.to}</TableCell>
                <TableCell className="text-fg-muted">{row.date}</TableCell>
                <TableCell>
                  <Badge variant={STATUS[row.status]}>{row.status}</Badge>
                </TableCell>
                <TableCell className="text-right">{row.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
