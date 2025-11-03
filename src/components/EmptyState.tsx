interface EmptyStateProps {
  type?: "no-data" | "error";
  context?: "transactions" | "banks" | "charge-profile" | "member-list" | "bank-statement";
  onAction?: () => void;
}

const emptyStateConfig = {
  transactions: {
    noData: {
      title: "No Transactions Found",
      message: "No transactions found for the selected period. Try adjusting your search filters.",
    },
    error: {
      title: "Unable to Load Transactions",
      message: "We're having trouble connecting to the transaction reports. Please refresh and try again.",
    },
  },
  banks: {
    noData: {
      title: "No Banks Found",
      message: "No bank details found. Try modifying your search filters.",
    },
    error: {
      title: "Unable to Load Banks",
      message: "We're having trouble connecting to the bank details. Please refresh and try again.",
    },
  },
  "charge-profile": {
    noData: {
      title: "No Charge Profiles Found",
      message: "No charge profiles found. Please add a new one or adjust your filters.",
    },
    error: {
      title: "Unable to Load Charge Profiles",
      message: "We're having trouble loading charge profiles. Please refresh and try again.",
    },
  },
  "member-list": {
    noData: {
      title: "No Members Found",
      message: "No members available at the moment. Try changing your search or filters.",
    },
    error: {
      title: "Unable to Load Members",
      message: "We're having trouble connecting to the member list. Please refresh and try again.",
    },
  },
  "bank-statement": {
    noData: {
      title: "No Statements Found",
      message: "No satements available at the moment. Try changing your search or filters.",
    },
    error: {
      title: "Unable to Load Bank Statement",
      message: "We're having trouble connecting to the bank statement list. Please refresh and try again.",
    },
  },
};

export default function EmptyState({
  type = "no-data",
  context = "transactions",
  onAction,
}: EmptyStateProps) {
  const isError = type === "error";

  // Dynamically pick the right texts based on context + type
  const config = emptyStateConfig[context][isError ? "error" : "noData"];

  const actionLabel = isError ? "RETRY" : "MODIFY SEARCH";
  const imageSrc = isError
    ? "https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
    : "https://cdn-icons-png.flaticon.com/512/4076/4076503.png";

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <img
        src={imageSrc}
        alt={isError ? "Error illustration" : "No data illustration"}
        className="w-40 h-40 mb-6 opacity-90"
      />

      <h3 className="text-primary-blue text-xl font-semibold mb-2">
        {config.title}
      </h3>

      <p className="text-gray text-base font-medium mb-6 max-w-md">
        {config.message}
      </p>

      {onAction && (
        <button
          onClick={onAction}
          className="bg-primary-blue hover:bg-secondary text-white font-semibold px-8 py-2.5 rounded-md transition-colors uppercase"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
