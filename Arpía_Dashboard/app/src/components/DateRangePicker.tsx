"use client"

import * as React from "react"
import { format, startOfDay, endOfDay } from "date-fns"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DatePickerWithRangeProps extends React.HTMLAttributes<HTMLDivElement> {
  date: DateRange | undefined
  setDate: (date: DateRange | undefined) => void
}

export function DatePickerWithRange({
  className,
  date,
  setDate,
}: DatePickerWithRangeProps) {
  const presets = [
    { label: "Hoy", getValue: () => ({ from: startOfDay(new Date()), to: endOfDay(new Date()) }) },
    { label: "Ayer", getValue: () => {
        const d = new Date();
        d.setDate(d.getDate() - 1);
        return { from: startOfDay(d), to: endOfDay(d) };
      }
    },
    { label: "Últimos 7 días", getValue: () => {
        const d = new Date();
        d.setDate(d.getDate() - 7);
        return { from: startOfDay(d), to: endOfDay(new Date()) };
      }
    },
    { label: "Últimos 30 días", getValue: () => {
        const d = new Date();
        d.setDate(d.getDate() - 30);
        return { from: startOfDay(d), to: endOfDay(new Date()) };
      }
    },
    { label: "Este Mes", getValue: () => {
        const d = new Date();
        return { from: startOfDay(new Date(d.getFullYear(), d.getMonth(), 1)), to: endOfDay(new Date()) };
      }
    },
    { label: "Año Actual", getValue: () => {
        const d = new Date();
        return { from: startOfDay(new Date(d.getFullYear(), 0, 1)), to: endOfDay(new Date()) };
      }
    },
    { label: "Todo el tiempo", getValue: () => undefined },
  ]

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[260px] justify-start text-left font-normal bg-secondary/50 border-border",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Seleccionar fecha</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 flex flex-col sm:flex-row" align="end">
          <div className="flex flex-col border-b sm:border-b-0 sm:border-r border-border p-2 min-w-[140px]">
            {presets.map((preset) => (
              <Button
                key={preset.label}
                variant="ghost"
                size="sm"
                className="justify-start font-normal text-xs h-8"
                onClick={() => setDate(preset.getValue())}
              >
                {preset.label}
              </Button>
            ))}
          </div>
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
            captionLayout="dropdown"
            fromYear={2020}
            toYear={new Date().getFullYear() + 2}
            pagedNavigation
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
