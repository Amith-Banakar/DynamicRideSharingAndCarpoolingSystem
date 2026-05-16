import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Users, CheckCircle, Clock, XCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const BookingCard = ({ booking, onCancel, onViewDetails, onRate, onPay }) => {
  const statusConfig = {
    CONFIRMED: {
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
      label: "Confirmed",
    },
    PENDING: {
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      label: "Pending",
    },
    APPROVED: {
      icon: CheckCircle,
      color: "text-blue-600",
      bg: "bg-blue-50",
      label: "Approved",
    },
    REJECTED: {
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
      label: "Rejected",
    },
    CANCELLED: {
      icon: XCircle,
      color: "text-gray-600",
      bg: "bg-gray-50",
      label: "Cancelled",
    },
    COMPLETED: {
      icon: CheckCircle,
      color: "text-purple-600",
      bg: "bg-purple-50",
      label: "Completed",
    },
  };

  // Prioritize showing the actual booking status. Only show COMPLETED if the booking status itself is COMPLETED (backend) or we want to force it.
  // User requested: "after payment... should show like confirmed".
  // So we will NOT override CONFIRMED with COMPLETED for the label.
  const displayStatus = booking.status;
  const isRideCompleted = booking.ride?.status === 'COMPLETED';

  const status = statusConfig[displayStatus] || statusConfig.PENDING;
  const StatusIcon = status.icon;

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:bg-muted/50 border hover:border-primary/50 group h-full flex flex-col">
      <CardContent className="p-5 flex-1 flex flex-col">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            Booking #{booking.id}
          </span>
          <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 ${status.bg}`}>
            <StatusIcon className={`h-3.5 w-3.5 ${status.color}`} />
            <span className={`text-xs font-medium ${status.color}`}>
              {status.label}
            </span>
          </div>
        </div>

        {/* Route Timeline */}
        <div className="mb-6 relative">
          <div className="flex items-center justify-between font-bold text-lg mb-2">
            <span className="truncate max-w-[45%]" title={booking.ride?.source}>{booking.ride?.source || 'N/A'}</span>
            <span className="truncate max-w-[45%] text-right" title={booking.ride?.destination}>{booking.ride?.destination || 'N/A'}</span>
          </div>

          <div className="relative flex items-center gap-2 mb-2">
            <div className="h-3 w-3 rounded-full border-2 border-primary bg-background z-10" />
            <div className="flex-1 h-[2px] bg-muted-foreground/20 relative">
              {/* Optional: Add Distance if available */}
            </div>
            <div className="h-3 w-3 rounded-full border-2 border-primary bg-background z-10" />
          </div>

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Source</span>
            <span>Destination</span>
          </div>
        </div>

        {/* Details */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded">
            <Users className="h-4 w-4" />
            <span>{booking.seatsBooked} seat(s)</span>
          </div>
          {booking.ride?.farePerSeat && (
            <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded">
              <span className="font-semibold">₹{booking.ride.farePerSeat}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto border-t pt-4 flex gap-2 flex-wrap">
          {onViewDetails && (
            <Button
              variant="secondary"
              size="sm"
              className="flex-1 min-w-[80px]"
              onClick={() => onViewDetails(booking)}
            >
              Details
            </Button>
          )}

          {(booking.status === 'APPROVED' || booking.status === 'PENDING_PAYMENT') && onPay && (
            <Button
              variant="default"
              size="sm"
              className="flex-1 min-w-[80px] animate-pulse bg-green-600 hover:bg-green-700"
              onClick={() => onPay(booking)}
            >
              Pay Now
            </Button>
          )}

          {displayStatus !== "CANCELLED" && displayStatus !== "COMPLETED" && displayStatus !== "REJECTED" && !isRideCompleted && onCancel && (
            <Button
              variant="destructive"
              size="sm"
              className="flex-1 min-w-[80px]"
              onClick={() => onCancel(booking.id)}
            >
              Cancel
            </Button>
          )}

          {(displayStatus === "COMPLETED" || isRideCompleted) && onRate && (
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-yellow-500 text-yellow-600 hover:bg-yellow-50"
              onClick={() => onRate(booking)}
            >
              Rate Driver
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BookingCard;
