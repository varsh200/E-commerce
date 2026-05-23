import { Check } from 'lucide-react';
import { Order } from '../data/mockData';

interface OrderTimelineProps {
  status: Order['status'];
  createdAt: Date;
}

const statusSteps = [
  { key: 'pending', label: 'Order Placed', description: 'We have received your order' },
  { key: 'processing', label: 'Processing', description: 'Your order is being prepared' },
  { key: 'shipped', label: 'Shipped', description: 'Your order is on the way' },
  { key: 'delivered', label: 'Delivered', description: 'Order has been delivered' },
] as const;

export function OrderTimeline({ status, createdAt }: OrderTimelineProps) {
  const currentIndex = statusSteps.findIndex((step) => step.key === status);

  const getEstimatedDate = (stepIndex: number) => {
    const date = new Date(createdAt);
    date.setDate(date.getDate() + stepIndex * 2);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="py-6">
      <div className="relative">
        {statusSteps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={step.key} className="relative pb-8 last:pb-0">
              {index < statusSteps.length - 1 && (
                <div
                  className={`absolute left-4 top-8 h-full w-0.5 ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-200'
                  }`}
                />
              )}
              <div className="flex items-start gap-4">
                <div
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    isCompleted
                      ? 'border-green-500 bg-green-500'
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  {isCompleted && <Check className="h-5 w-5 text-white" />}
                </div>
                <div className="flex-1 pt-0.5">
                  <div className="flex items-center justify-between">
                    <h4
                      className={`font-semibold ${
                        isCurrent ? 'text-green-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                      }`}
                    >
                      {step.label}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {isCompleted && index === 0
                        ? createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                        : !isCompleted
                        ? `Est. ${getEstimatedDate(index)}`
                        : ''}
                    </span>
                  </div>
                  <p
                    className={`text-sm ${
                      isCompleted ? 'text-gray-600' : 'text-gray-400'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
