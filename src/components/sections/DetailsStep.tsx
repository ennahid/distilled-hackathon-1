import DescribeItem from "@/components/sections/DescribeItem";
import Photos from "@/components/sections/Photos";
import PriceAndPayment from "@/components/sections/PriceAndPayment";
import Location from "@/components/sections/Location";

type DetailsStepProps = {
  category: { top: string; sub: string } | null;
  title: string;
  description: string;
  photo?: string | null;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onRemovePhoto?: () => void;
};

export default function DetailsStep({
  category,
  title,
  description,
  photo,
  onTitleChange,
  onDescriptionChange,
  onRemovePhoto,
}: DetailsStepProps) {
  return (
    <div className="px-4">
      <DescribeItem
        category={category}
        title={title}
        description={description}
        onTitleChange={onTitleChange}
        onDescriptionChange={onDescriptionChange}
      />
      <Photos photo={photo} onRemovePhoto={onRemovePhoto} />
      <PriceAndPayment />
      <Location />
    </div>
  );
}
