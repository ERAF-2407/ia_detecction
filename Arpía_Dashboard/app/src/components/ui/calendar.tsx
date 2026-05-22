"use client"

import * as React from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "lucide-react"
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  getYear,
  setYear,
  setMonth,
  eachDayOfInterval,
  isToday,
  isBefore,
  isAfter,
  parseISO,
} from "date-fns"
import { es } from "date-fns/locale"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"

// ==========================================
// TIPOS
// ==========================================

export interface DateRange {
  from: Date | undefined
  to: Date | undefined
}

export type DateSelection = Date | DateRange | Date[] | undefined

export interface CalendarProps {
  mode?: "single" | "range" | "multiple"
  selected?: DateSelection
  onSelect?: (date: DateSelection) => void
  // ✅ CONTROL TOTAL DEL MES MOSTRADO
  month?: Date
  onMonthChange?: (month: Date) => void
  // ✅ CONFIGURACIÓN
  numberOfMonths?: number
  showOutsideDays?: boolean
  locale?: Locale
  disabled?: (date: Date) => boolean
  className?: string
  classNames?: Partial<Record<keyof typeof defaultClassNames, string>>
  components?: Partial<CalendarComponents>
  // ✅ FECHAS LÍMITE (solo desactivan, no navegan)
  minDate?: Date
  maxDate?: Date
}

export interface CalendarComponents {
  Root: React.FC<RootProps>
  Header: React.FC<HeaderProps>
  Month: React.FC<MonthProps>
  Day: React.FC<DayProps>
  Nav: React.FC<NavProps>
  WeekRow: React.FC<WeekRowProps>
}

export interface RootProps {
  children: React.ReactNode
  className?: string
}

export interface HeaderProps {
  month: Date
  onMonthChange: (month: Date) => void
  onYearChange?: (year: number) => void
  locale?: Locale
  className?: string
}

export interface MonthProps {
  month: Date
  days: Date[]
  selected?: DateSelection
  onSelect?: (date: Date) => void
  disabled?: (date: Date) => boolean
  showOutsideDays?: boolean
  locale?: Locale
  className?: string
  components?: Partial<CalendarComponents>
}

export interface DayProps {
  date: Date
  currentMonth: Date
  selected?: DateSelection
  onSelect?: (date: Date) => void
  disabled?: (date: Date) => boolean
  showOutsideDays?: boolean
  locale?: Locale
  className?: string
}

export interface NavProps {
  month: Date
  onPrevious: () => void
  onNext: () => void
  onToday?: () => void
  className?: string
}

export interface WeekRowProps {
  children: React.ReactNode
  className?: string
}

// ==========================================
// UTILIDADES
// ==========================================

const defaultClassNames = {
  root: "p-3 space-y-4",
  months: "flex flex-col space-y-4 md:space-y-0 md:flex-row md:space-x-4",
  month: "space-y-4",
  caption: "flex justify-center pt-1 relative items-center",
  caption_label: "text-sm font-medium",
  nav: "flex items-center space-x-1",
  nav_button: cn(
    buttonVariants({ variant: "outline" }),
    "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
  ),
  table: "w-full border-collapse space-y-1",
  head_row: "flex",
  head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
  row: "flex w-full mt-2",
  cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-range-start)]:rounded-l-md first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md",
  day: cn(
    buttonVariants({ variant: "ghost" }),
    "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
  ),
  day_range_start: "day-range-start",
  day_range_end: "day-range-end",
  day_range_middle: "day-range-middle bg-accent text-accent-foreground",
  day_selected:
    "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
  day_today: "bg-accent text-accent-foreground",
  day_outside: "text-muted-foreground opacity-50",
  day_disabled: "text-muted-foreground opacity-50",
  day_hidden: "invisible",
}

// ==========================================
// COMPONENTES BASE
// ==========================================

function CalendarRoot({ children, className }: RootProps) {
  return <div className={cn("calendar", className)}>{children}</div>
}

function CalendarNav({ month, onPrevious, onNext, onToday, className }: NavProps) {
  return (
    <div className={cn("flex items-center justify-between px-2", className)}>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          onClick={onPrevious}
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </Button>
        {onToday && (
          <Button
            variant="ghost"
            className="h-7 px-2 text-xs"
            onClick={onToday}
          >
            Hoy
          </Button>
        )}
      </div>
      
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          onClick={onNext}
        >
          <ChevronRightIcon className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

function CalendarHeader({ month, onMonthChange, locale = es, className }: HeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const years = Array.from({ length: 20 }, (_, i) => getYear(new Date()) - 10 + i)
  const months = Array.from({ length: 12 }, (_, i) => i)

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="flex items-center gap-2">
        {/* Selector de Mes */}
        <div className="relative">
          <select
            value={month.getMonth()}
            onChange={(e) => {
              const newMonth = setMonth(month, parseInt(e.target.value))
              onMonthChange(newMonth)
            }}
            className="h-8 rounded-md border border-input bg-transparent px-3 py-1 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {format(setMonth(new Date(), m), "MMMM", { locale })}
              </option>
            ))}
          </select>
        </div>

        <span className="text-sm font-medium">de</span>

        {/* Selector de Año */}
        <div className="relative">
          <select
            value={getYear(month)}
            onChange={(e) => {
              const newMonth = setYear(month, parseInt(e.target.value))
              onMonthChange(newMonth)
            }}
            className="h-8 rounded-md border border-input bg-transparent px-3 py-1 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

function CalendarDay({
  date,
  currentMonth,
  selected,
  onSelect,
  disabled,
  showOutsideDays = true,
  locale = es,
  className,
}: DayProps) {
  const isSelected = React.useMemo(() => {
    if (!selected) return false
    if (selected instanceof Date) {
      return isSameDay(date, selected)
    }
    if (Array.isArray(selected)) {
      return selected.some((d) => isSameDay(date, d))
    }
    if ("from" in selected && selected.from) {
      if (!selected.to) return isSameDay(date, selected.from)
      return (
        (isAfter(date, selected.from) || isSameDay(date, selected.from)) &&
        (isBefore(date, selected.to) || isSameDay(date, selected.to))
      )
    }
    return false
  }, [date, selected])

  const isRangeStart = React.useMemo(() => {
    if (!selected || !(selected instanceof Object) || !("from" in selected)) return false
    return selected.from && isSameDay(date, selected.from)
  }, [date, selected])

  const isRangeEnd = React.useMemo(() => {
    if (!selected || !(selected instanceof Object) || !("to" in selected)) return false
    return selected.to && isSameDay(date, selected.to)
  }, [date, selected])

  const isRangeMiddle = React.useMemo(() => {
    if (!selected || !(selected instanceof Object) || !("from" in selected) || !("to" in selected)) return false
    if (!selected.from || !selected.to) return false
    return isAfter(date, selected.from) && isBefore(date, selected.to)
  }, [date, selected])

  const isCurrentMonth = isSameMonth(date, currentMonth)
  const isTodayDate = isToday(date)
  const isDisabled = disabled ? disabled(date) : false

  if (!isCurrentMonth && !showOutsideDays) {
    return <div className={cn("w-9 h-9", className)} />
  }

  return (
    <td className={cn("h-9 w-9 text-center text-sm p-0 relative", className)}>
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-9 w-9 p-0 font-normal",
          !isCurrentMonth && "text-muted-foreground opacity-50",
          isTodayDate && !isSelected && "bg-accent text-accent-foreground",
          isSelected && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
          isRangeStart && "rounded-l-md bg-primary text-primary-foreground",
          isRangeEnd && "rounded-r-md bg-primary text-primary-foreground",
          isRangeMiddle && "rounded-none bg-accent text-accent-foreground",
          isDisabled && "text-muted-foreground opacity-50 cursor-not-allowed",
          !isCurrentMonth && !isSelected && "day-outside"
        )}
        disabled={isDisabled}
        onClick={() => onSelect?.(date)}
      >
        {format(date, "d")}
      </Button>
    </td>
  )
}

function CalendarMonth({
  month,
  selected,
  onSelect,
  disabled,
  showOutsideDays = true,
  locale = es,
  className,
}: MonthProps) {
  const days = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { locale })
    const end = endOfWeek(endOfMonth(month), { locale })
    return eachDayOfInterval({ start, end })
  }, [month, locale])

  const weeks = React.useMemo(() => {
    const weeks: Date[][] = []
    let currentWeek: Date[] = []
    
    days.forEach((day, index) => {
      if (index % 7 === 0 && currentWeek.length > 0) {
        weeks.push(currentWeek)
        currentWeek = []
      }
      currentWeek.push(day)
    })
    
    if (currentWeek.length > 0) {
      weeks.push(currentWeek)
    }
    
    return weeks
  }, [days])

  const weekDays = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"]

  return (
    <div className={cn("space-y-4", className)}>
      <table className="w-full border-collapse">
        <thead>
          <tr className="flex">
            {weekDays.map((day) => (
              <th
                key={day}
                className="text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex} className="flex w-full mt-2">
              {week.map((day) => (
                <CalendarDay
                  key={day.toISOString()}
                  date={day}
                  currentMonth={month}
                  selected={selected}
                  onSelect={onSelect}
                  disabled={disabled}
                  showOutsideDays={showOutsideDays}
                  locale={locale}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

function Calendar({
  mode = "single",
  selected,
  onSelect,
  month: controlledMonth,
  onMonthChange: controlledOnMonthChange,
  numberOfMonths = 1,
  showOutsideDays = true,
  locale = es,
  disabled,
  className,
  classNames: customClassNames,
  minDate,
  maxDate,
  ...props
}: CalendarProps) {
  // ✅ ESTADO INTERNO DEL MES (solo si no está controlado)
  const [internalMonth, setInternalMonth] = React.useState<Date>(() => {
    if (controlledMonth) return controlledMonth
    // Si hay selección, empezar desde ahí
    if (selected instanceof Date) return startOfMonth(selected)
    if (selected && typeof selected === "object" && "from" in selected && selected.from) {
      return startOfMonth(selected.from)
    }
    return startOfMonth(new Date())
  })

  // ✅ USAR CONTROLADO O INTERNO
  const currentMonth = controlledMonth ?? internalMonth
  const setCurrentMonth = controlledOnMonthChange ?? setInternalMonth

  // ✅ NAVEGACIÓN MANUAL (nunca cambia automáticamente)
  const goToPrevious = React.useCallback(() => {
    setCurrentMonth((prev) => subMonths(prev, 1))
  }, [setCurrentMonth])

  const goToNext = React.useCallback(() => {
    setCurrentMonth((prev) => addMonths(prev, 1))
  }, [setCurrentMonth])

  const goToToday = React.useCallback(() => {
    setCurrentMonth(startOfMonth(new Date()))
  }, [setCurrentMonth])

  const handleMonthChange = React.useCallback((newMonth: Date) => {
    setCurrentMonth(newMonth)
  }, [setCurrentMonth])

  // ✅ HANDLER DE SELECCIÓN
  const handleSelect = React.useCallback((date: Date) => {
    if (!onSelect) return

    if (mode === "single") {
      onSelect(date)
    } else if (mode === "range") {
      const currentRange = selected as DateRange | undefined
      
      if (!currentRange?.from || (currentRange.from && currentRange.to)) {
        // Iniciar nuevo rango
        onSelect({ from: date, to: undefined })
      } else {
        // Completar rango
        if (isBefore(date, currentRange.from)) {
          onSelect({ from: date, to: currentRange.from })
        } else {
          onSelect({ from: currentRange.from, to: date })
        }
      }
    } else if (mode === "multiple") {
      const current = (selected as Date[]) || []
      const exists = current.some((d) => isSameDay(d, date))
      if (exists) {
        onSelect(current.filter((d) => !isSameDay(d, date)))
      } else {
        onSelect([...current, date])
      }
    }
  }, [mode, selected, onSelect])

  // ✅ GENERAR MESES A MOSTRAR
  const monthsToShow = React.useMemo(() => {
    return Array.from({ length: numberOfMonths }, (_, i) => {
      return addMonths(currentMonth, i)
    })
  }, [currentMonth, numberOfMonths])

  // ✅ FUNCIÓN DISABLED CON LÍMITES
  const isDisabled = React.useCallback((date: Date) => {
    if (disabled && disabled(date)) return true
    if (minDate && isBefore(date, minDate)) return true
    if (maxDate && isAfter(date, maxDate)) return true
    return false
  }, [disabled, minDate, maxDate])

  return (
    <div className={cn("bg-background p-3 rounded-md border", className)}>
      {/* ✅ HEADER CON SELECTORES DE MES/AÑO */}
      <div className="flex flex-col gap-4 mb-4">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={goToPrevious}
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>
          
          <CalendarHeader
            month={currentMonth}
            onMonthChange={handleMonthChange}
            locale={locale}
          />
          
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={goToNext}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={goToToday}
            className="text-xs"
          >
            Ir a hoy
          </Button>
        </div>
      </div>

      {/* ✅ MESES */}
      <div className={cn(
        "flex gap-4",
        numberOfMonths > 1 && "flex-row overflow-x-auto"
      )}>
        {monthsToShow.map((month, index) => (
          <div key={index} className="flex-1 min-w-[280px]">
            {numberOfMonths > 1 && (
              <div className="text-center font-medium mb-2">
                {format(month, "MMMM yyyy", { locale })}
              </div>
            )}
            <CalendarMonth
              month={month}
              selected={selected}
              onSelect={handleSelect}
              disabled={isDisabled}
              showOutsideDays={showOutsideDays}
              locale={locale}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// COMPONENTE ESPECIALIZADO PARA RANGOS LARGOS
// ==========================================

interface DateRangePickerProps extends Omit<CalendarProps, "mode" | "selected" | "onSelect"> {
  value?: DateRange
  onChange?: (range: DateRange) => void
  presets?: { label: string; range: DateRange }[]
}

function DateRangePicker({
  value,
  onChange,
  presets,
  numberOfMonths = 2,
  ...props
}: DateRangePickerProps) {
  const [range, setRange] = React.useState<DateRange>(value || { from: undefined, to: undefined })

  React.useEffect(() => {
    if (value) setRange(value)
  }, [value])

  const handleSelect = React.useCallback((newRange: DateRange | undefined) => {
    if (!newRange) return
    setRange(newRange)
    onChange?.(newRange)
  }, [onChange])

  return (
    <div className="space-y-4">
      {/* Presets */}
      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <Button
              key={preset.label}
              variant="outline"
              size="sm"
              onClick={() => handleSelect(preset.range)}
            >
              {preset.label}
            </Button>
          ))}
        </div>
      )}

      {/* Rango seleccionado */}
      <div className="flex items-center justify-between text-sm">
        <div>
          {range.from ? (
            <span className="font-medium">
              {format(range.from, "PPP", { locale: es })}
            </span>
          ) : (
            <span className="text-muted-foreground">Fecha inicio</span>
          )}
        </div>
        <span className="text-muted-foreground">→</span>
        <div>
          {range.to ? (
            <span className="font-medium">
              {format(range.to, "PPP", { locale: es })}
            </span>
          ) : (
            <span className="text-muted-foreground">Fecha fin</span>
          )}
        </div>
      </div>

      {/* Calendario */}
      <Calendar
        mode="range"
        selected={range}
        onSelect={handleSelect}
        numberOfMonths={numberOfMonths}
        {...props}
      />
    </div>
  )
}

// ==========================================
// EXPORTS
// ==========================================

export {
  Calendar,
  DateRangePicker,
  CalendarRoot,
  CalendarNav,
  CalendarHeader,
  CalendarMonth,
  CalendarDay,
}

export type { CalendarProps, DateRange, DateSelection, DateRangePickerProps }