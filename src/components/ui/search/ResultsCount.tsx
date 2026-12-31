'use client';

export interface ResultsCountProps {
  showing: number;
  total: number;
  itemLabel: string;
}

export default function ResultsCount({ showing, total, itemLabel }: ResultsCountProps) {
  return (
    <div className="mb-6">
      <p className="text-gray-600">
        Showing {showing} of {total} {itemLabel}
      </p>
    </div>
  );
}
