type CheckboxProps = {
  label?: string;
  name?: string;
  defaultChecked?: boolean;
};

export default function Checkbox({ label, name, defaultChecked }: CheckboxProps) {
  return (
    <label className="mr-5 inline-flex cursor-pointer select-none items-center gap-1.5 text-[13px] text-[#333] last:mr-0">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} />
      {label ? <span>{label}</span> : null}
    </label>
  );
}
