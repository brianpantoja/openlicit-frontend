// src/shared/ui/licitaciones.tsx
"use client";

import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/ui/popover";
import { Calendar } from "@/shared/ui/calendar";
import { Button } from "@/shared/ui/button";

interface LicitacionesDatePickerProps {
  label: string;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
}

export function LicitacionesDatePicker({ 
  label, 
  value, 
  onChange 
}: LicitacionesDatePickerProps) {
  const [date, setDate] = useState<Date | undefined>(value);
  const [month, setMonth] = useState<Date>(new Date());

  // Rango de años (2020–2030)
  const years = Array.from({ length: 13 }, (_, i) => 2018 + i);

  // Sincronizar con cambios externos
  useEffect(() => {
    setDate(value);
  }, [value]);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    onChange?.(selectedDate);
  };

  const handleTimeChange = (timeValue: string) => {
    if (date) {
      const [hours, minutes] = timeValue.split(":").map(Number);
      const newDate = new Date(date);
      newDate.setHours(hours);
      newDate.setMinutes(minutes);
      setDate(newDate);
      onChange?.(newDate);
    } else {
      // Si no hay fecha seleccionada, crear una nueva con la hora
      const newDate = new Date();
      const [hours, minutes] = timeValue.split(":").map(Number);
      newDate.setHours(hours);
      newDate.setMinutes(minutes);
      setDate(newDate);
      onChange?.(newDate);
    }
  };

  const getDisplayText = () => {
    if (!date) {
      return "Seleccionar fecha";
    }
    return format(date, "PPP", { locale: es });
  };

  return (
    <div className="flex flex-col w-full">
      <label className="text-sm font-semibold text-gray-700 mb-1">
        {label}
      </label>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`w-full justify-between rounded-lg border border-teal-300 
              px-3 py-2 text-sm font-normal text-gray-700 bg-white 
              hover:bg-teal-50 hover:border-teal-500 focus:outline-none 
              focus:ring-2 focus:ring-teal-300 transition-all duration-200
              ${!date ? "text-gray-400" : ""}`}
          >
            {getDisplayText()}
            <CalendarIcon className="ml-2 h-4 w-4 text-teal-600" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          side="top"
          align="center"
          className="w-auto rounded-xl border border-teal-200 shadow-lg bg-white 
                     animate-in fade-in-50 slide-in-from-bottom-2 z-50 
                     max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl
                     p-2 sm:p-3"
        >
          {/* Selector de mes y año */}
          <div className="flex flex-wrap justify-between items-center mb-2 gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setMonth(new Date(month.getFullYear(), month.getMonth() - 1))
              }
              className="text-teal-600 hover:bg-teal-100 rounded-full"
              type="button"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2 items-center flex-wrap sm:flex-nowrap">
              <div className="relative">
                <select
                  value={month.getMonth()}
                  onChange={(e) =>
                    setMonth(
                      new Date(month.getFullYear(), Number(e.target.value))
                    )
                  }
                  className="appearance-none border border-teal-300 rounded-lg text-sm text-gray-700 
                   px-3 py-1.5 pr-8 focus:ring-2 focus:ring-teal-300 focus:border-teal-500 
                   capitalize w-full sm:w-auto bg-white cursor-pointer hover:border-teal-500"
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={i}>
                      {format(new Date(0, i), "MMMM", { locale: es })}
                    </option>
                  ))}
                </select>
                <ChevronLeft className="absolute right-2 top-2.5 h-4 w-4 text-teal-600 rotate-[-90deg] pointer-events-none" />
              </div>
              <div className="relative">
                <select
                  value={month.getFullYear()}
                  onChange={(e) =>
                    setMonth(new Date(Number(e.target.value), month.getMonth()))
                  }
                  className="appearance-none border border-teal-300 rounded-lg text-sm text-gray-700 
                   px-3 py-1.5 pr-8 focus:ring-2 focus:ring-teal-300 focus:border-teal-500 
                   bg-white w-full sm:w-auto cursor-pointer hover:border-teal-500"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <ChevronLeft className="absolute right-2 top-2.5 h-4 w-4 text-teal-600 rotate-[-90deg] pointer-events-none" />
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setMonth(new Date(month.getFullYear(), month.getMonth() + 1))
              }
              className="text-teal-600 hover:bg-teal-100 rounded-full"
              type="button"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Calendario */}
          <div className="w-full flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleDateSelect}
              month={month}
              onMonthChange={setMonth}
              locale={{
                ...es,
                localize: {
                  ...es.localize,
                  day: (n: number) => {
                    const dias = [
                      "Dom",
                      "Lun",
                      "Mar",
                      "Mié",
                      "Jue",
                      "Vie",
                      "Sáb",
                    ];
                    return dias[n] || "";
                  },
                },
              }}
              className="[&_.rdp-caption]:hidden [&_.rdp-nav]:hidden
                         [&_.rdp-day_selected]:bg-teal-500 [&_.rdp-day_selected]:text-white 
                         [&_.rdp-day_selected:hover]:bg-teal-600 
                         [&_.rdp-day_today]:border-teal-500 [&_.rdp-day_today]:text-teal-700 
                         rounded-lg border border-teal-200 bg-teal-50 shadow-sm transition-all
                         text-xs sm:text-sm md:text-base scale-90 sm:scale-95 md:scale-100
                         w-[95%] sm:w-full"
            />
          </div>

          {/* Selector de hora */}
          <div className="mt-3 w-full">
            <label className="text-xs font-medium text-teal-700">Hora</label>
            <input
              type="time"
              value={date ? format(date, "HH:mm") : ""}
              onChange={(e) => handleTimeChange(e.target.value)}
              className="w-full mt-1 rounded-lg border border-teal-300 px-3 py-1 text-sm 
                focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-500 
                bg-white text-gray-700 hover:border-teal-500 transition-all duration-200"
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
