import Button from "./Button";

type PageHeaderProps = {
  title: string;
  active: boolean;
  onToggleFilter?: () => void;
};

export default function PageHeader({
  title,
  active,
  onToggleFilter,
}: PageHeaderProps) {
  return (
    <div className="flex justify-between gap-3 items-center">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <Button
        icon={
          <i
            className={`pi pi-filter text-base ${
              active ? "text-primary-blue" : "text-black"
            }`}
          />
        }
        onClick={onToggleFilter}
        variant="text"
        className={`${active ? "text-primary-blue" : "text-black"}`}
      >
        Filter
      </Button>
    </div>
  );
}
