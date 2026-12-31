'use client';

import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { twMerge } from 'tailwind-merge';
import Button from '@/components/ui/foundations/Button';

interface SuccessMessageProps {
  title: string;
  description: string;
  buttonText: string;
  onButtonClick: () => void;
  className?: string;
}

export default function SuccessMessage({
  title,
  description,
  buttonText,
  onButtonClick,
  className,
}: SuccessMessageProps) {
  return (
    <div className={twMerge('text-center', className)}>
      <CheckCircleIcon className="w-16 h-16 mx-auto mb-6 text-green-600" />
      <h2 className="text-3xl font-bold mb-4 text-gray-900">{title}</h2>
      <p className="text-xl mb-8 text-gray-600">{description}</p>
      <Button onClick={onButtonClick} size="lg">
        {buttonText}
      </Button>
    </div>
  );
}
