export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
  const percent = Math.round((booked / seats) * 100);
  const isFull = booked >= seats;
  const isAlmostFull = percent >= 80;

  const fillColor = isFull ? "bg-red-500" : isAlmostFull ? "bg-amber-500" : "bg-emerald-500";

  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-gray-600">
        <span>{booked}/{seats} booked</span>
        <span>{isFull ? "Full" : `${seats - booked} left`}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        {/* only inline style allowed: width from data */}
        <div className={`h-full rounded-full ${fillColor}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}