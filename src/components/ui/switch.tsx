"use client";

import { Switch as RSwitch } from "radix-ui";
import { cn } from "@/lib/utils";

export function Switch({
  checked,
  onChange,
  label,
  className,
  id,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  className?: string;
  id?: string;
}) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2 text-[13px] text-fg-2", className)}>
      <RSwitch.Root
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        className="relative h-[18px] w-8 shrink-0 before:absolute before:-inset-x-1 before:-inset-y-2.5 before:content-[''] rounded-full bg-surface-3 ring-1 ring-inset ring-border transition-colors data-[state=checked]:bg-accent data-[state=checked]:ring-accent"
      >
        <RSwitch.Thumb className="block size-3.5 translate-x-0.5 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-[16px]" />
      </RSwitch.Root>
      {label}
    </label>
  );
}
