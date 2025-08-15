import React from "react";
import Image from "next/image";

import {cn} from "@/shared/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps extends React.ComponentPropsWithoutRef<"select"> {
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({options, className, ...props}, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          {...props}
          className={cn(
            "appearance-none border rounded-full text-xs bg-muted px-3 py-1.5 pr-8 text-foreground",
            className,
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
          <Image alt="arrow" height={24} src="/assets/svg/down-arrow.svg" width={14} />
        </div>
      </div>
    );
  },
);

Select.displayName = "Select";
