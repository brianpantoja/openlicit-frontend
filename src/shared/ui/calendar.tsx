"use client";

import * as React from "react";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import { DayButton, DayPicker, getDefaultClassNames } from "react-day-picker";
import { cn } from "@/shared/lib/utils";
import { Button, buttonVariants } from "@/shared/ui/button";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  buttonVariant = "ghost",
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
}) {
  const defaultClassNames = getDefaultClassNames();

  const [month, setMonth] = React.useState<Date>(new Date());

  return (
    <DayPicker
      month={month}
      onMonthChange={setMonth}
      fromYear={2020}
      toYear={2035}
      showOutsideDays={showOutsideDays}
      captionLayout="dropdown"
      className={cn(
        "bg-background group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]&]:bg-transparent [[data-slot=popover-content]&]:bg-transparent",
        String.raw`rtl:**:[.rdp-button_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button_previous>svg]:rotate-180`,
        className
      )}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("es-ES", { month: "long" }),
        formatYearDropdown: (date) => date.getFullYear().toString(),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "flex gap-4 flex-col md:flex-row relative",
          defaultClassNames.months
        ),
        month: cn("flex flex-col w-full gap-4", defaultClassNames.month),
        nav: cn(
          "flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
          defaultClassNames.button_next
        ),
        month_caption: cn("hidden", defaultClassNames.month_caption),
        dropdowns: cn(
          "flex justify-center items-center gap-2 mb-3 mt-1",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative border border-teal-300 rounded-md p-1 text-sm bg-white shadow-sm focus-within:ring-2 focus-within:ring-teal-300",
          defaultClassNames.dropdown_root
        ),
        caption_label: cn("hidden", defaultClassNames.caption_label),
        table: "w-full border-collapse",
        weekdays: cn(
          "flex text-teal-700 font-medium",
          defaultClassNames.weekdays
        ),
        weekday: cn(
          "rounded-md flex-1 text-[0.8rem] select-none",
          defaultClassNames.weekday
        ),
        week: cn("flex w-full mt-2", defaultClassNames.week),
        day: cn(
          "relative w-full h-full text-center aspect-square select-none",
          defaultClassNames.day
        ),
        today: cn(
          "border border-teal-400 text-teal-700 font-semibold rounded-md",
          defaultClassNames.today
        ),
        selected: cn(
          "bg-teal-500 text-white font-semibold rounded-md hover:bg-teal-600",
          defaultClassNames.selected
        ),
        ...classNames,
      }}
      components={{
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon
                className={cn("size-4 text-teal-600", className)}
                {...props}
              />
            );
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon
                className={cn("size-4 text-teal-600", className)}
                {...props}
              />
            );
          }

          return (
            <ChevronDownIcon
              className={cn("size-4 text-teal-600", className)}
              {...props}
            />
          );
        },
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames();
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  const isOutside = modifiers.outside;
  const isSelected = modifiers.selected;

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString()}
      className={cn(
        "transition-all rounded-md w-9 h-9 text-sm",
        !isOutside && "hover:bg-teal-100 hover:text-teal-700 text-gray-700",
        isOutside && "text-gray-300 bg-transparent hover:bg-transparent",
        isSelected && "bg-teal-500 text-white font-semibold hover:bg-teal-500",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
