import Panel from "@/components/Panel";
import FormRow from "@/components/FormRow";
import Checkbox from "@/components/Checkbox";

type Category = { top: string; sub: string };

type DescribeItemProps = {
  category: Category | null;
  title: string;
  description: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
};

function CategoryBreadcrumb({ category }: { category: Category | null }) {
  if (!category) {
    return <span className="text-[#9aa4ad]">No category selected</span>;
  }
  return (
    <span className="leading-[26px]">
      <a href="#" className="text-[#2f6fb0] hover:underline">
        {category.top}
      </a>
      {category.sub ? (
        <>
          <span className="mx-1.5 text-[#9aa4ad]">&gt;</span>
          <span className="font-bold text-[#333]">{category.sub}</span>
        </>
      ) : null}
    </span>
  );
}

export default function DescribeItem({
  category,
  title,
  description,
  onTitleChange,
  onDescriptionChange,
}: DescribeItemProps) {
  return (
    <Panel title="Describe your item">
      <FormRow label="Category:">
        <CategoryBreadcrumb category={category} />
      </FormRow>

      <FormRow label="Title:">
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className="adv-input w-[260px]"
        />
      </FormRow>

      <FormRow label="Description:">
        <textarea
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          className="adv-input h-[162px] w-[300px] resize"
        />
      </FormRow>

      <FormRow label="New item:">
        <Checkbox label="Brand new item, unused with original packing" />
      </FormRow>

      <FormRow label="Shipping:">
        <div className="flex flex-wrap items-center gap-y-2">
          <Checkbox label="Collection" defaultChecked />
          <Checkbox label="Delivery" defaultChecked />
          <Checkbox label="Post/Courier" defaultChecked />
          <Checkbox label="To be arranged" defaultChecked />
        </div>
      </FormRow>
    </Panel>
  );
}
