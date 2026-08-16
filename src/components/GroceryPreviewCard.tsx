import { ArrowRight, Info } from "lucide-react";
import GroceryChip from "./GroceryChip";
import "../styles/meals.css";

type GroceryPreviewCardProps = {
  names: string[];
  itemCount: number;
  onGenerate: () => void;
};

export default function GroceryPreviewCard({
  names,
  itemCount,
  onGenerate,
}: GroceryPreviewCardProps) {
  return (
    <section className="grocery-card">
      <div className="grocery-head">
        <div className="grocery-title">
          <h2>Grocery preview</h2>
          <button type="button" className="meals-info" aria-label="About grocery preview">
            <Info size={13} strokeWidth={1.7} />
          </button>
        </div>
        <span>{itemCount} items</span>
      </div>
      <div className="grocery-chips">
        {names.map((name) => (
          <GroceryChip key={name} name={name} />
        ))}
      </div>
      <button type="button" className="grocery-cta" onClick={onGenerate}>
        Generate full grocery list
        <ArrowRight size={16} strokeWidth={2.2} />
      </button>
    </section>
  );
}
