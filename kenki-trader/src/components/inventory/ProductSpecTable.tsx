import type { ProductWithCategory } from "@/types/product";
import type { Json } from "@/types/database";
import { formatHours, formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ProductSpecTableProps {
  product: ProductWithCategory;
  className?: string;
}

// Keys that are surfaced in coreSpecs or are display-only duplicates
const SPECS_EXCLUDE_KEYS = new Set(["operating_hours_display", "serial_number"]);

function formatSpecValue(value: Json): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return value.toLocaleString();
  if (typeof value === "string") return value;
  return String(value);
}

function formatSpecKey(key: string): string {
  const overrides: Record<string, string> = {
    max_output: "Max Output",
    engine: "Engine",
    size: "Size / Weight Class",
  };
  return overrides[key] ?? key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatCondition(condition: string): string {
  const map: Record<string, string> = {
    new: "New",
    used: "Used",
    excellent: "Excellent",
    good: "Good",
    fair: "Fair",
    as_is: "As-Is",
  };
  return map[condition] ?? condition.charAt(0).toUpperCase() + condition.slice(1);
}

/**
 * WHY <dl><dt><dd>:
 * Machine specs are definition pairs (label → value), not tabular data.
 * <dl> is semantically correct and gives screen readers a "definition list" landmark.
 */
export function ProductSpecTable({ product, className }: ProductSpecTableProps) {
  // Pull serial_number out of JSONB specs so it appears in the main spec block
  const specsObj =
    product.specs && typeof product.specs === "object" && !Array.isArray(product.specs)
      ? (product.specs as Record<string, Json>)
      : {};
  const serialNumber = specsObj.serial_number;

  const coreSpecs = [
    { label: "Stock Number", value: product.stock_number },
    { label: "Brand", value: product.brand },
    { label: "Model", value: product.model },
    { label: "Year", value: product.year ? String(product.year) : null },
    {
      label: "Operating Hours",
      value: product.operating_hours != null ? formatHours(product.operating_hours) : null,
    },
    { label: "Condition", value: formatCondition(product.condition) },
    { label: "Category", value: product.categories?.name ?? null },
    {
      label: "Serial / Chassis No.",
      value: serialNumber != null ? String(serialNumber) : null,
    },
    { label: "Port of Loading", value: product.port_of_loading ?? null },
    {
      label: "Price",
      value: product.price_on_request
        ? "Price on Request"
        : product.price
          ? formatPrice(product.price, product.currency)
          : null,
    },
  ].filter((spec) => spec.value !== null && spec.value !== undefined && spec.value !== "");

  // All remaining JSONB entries that aren't already surfaced above
  const additionalSpecs = Object.entries(specsObj).filter(
    ([key, v]) => !SPECS_EXCLUDE_KEYS.has(key) && v !== null && v !== undefined && v !== ""
  );

  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <h2 className="text-lg font-semibold text-navy-950 mb-4">Specifications</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-0 gap-y-0 border border-gray-200 rounded-lg overflow-hidden">
          {coreSpecs.map((spec, i) => (
            <div
              key={spec.label}
              className={cn(
                "flex justify-between gap-4 px-4 py-3 text-sm border-b border-gray-100",
                Math.floor(i / 2) % 2 === 0 ? "bg-white" : "bg-gray-50/60"
              )}
            >
              <dt className="font-medium text-gray-500 whitespace-nowrap shrink-0">{spec.label}</dt>
              <dd className="text-navy-950 font-semibold text-right">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {additionalSpecs.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-navy-950 mb-3">Additional Details</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-0 gap-y-0 border border-gray-200 rounded-lg overflow-hidden">
            {additionalSpecs.map(([key, value], i) => (
              <div
                key={key}
                className={cn(
                  "flex justify-between gap-4 px-4 py-3 text-sm border-b border-gray-100",
                  Math.floor(i / 2) % 2 === 0 ? "bg-white" : "bg-gray-50/60"
                )}
              >
                <dt className="font-medium text-gray-500 whitespace-nowrap shrink-0">
                  {formatSpecKey(key)}
                </dt>
                <dd className="text-navy-950 font-semibold text-right">
                  {formatSpecValue(value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
