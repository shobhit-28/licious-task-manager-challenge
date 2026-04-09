import flatpickr from "flatpickr"
import { useEffect, useRef } from "react"

type CloseFn = (date: string) => void

export const UseCalendarHook = (
    open: boolean = false,
    close: CloseFn = () => { },
    date?: string
) => {
    const calendarRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (!open) return

        const id = requestAnimationFrame(() => {
            if (!calendarRef.current) return

            flatpickr(calendarRef.current, {
                inline: true,
                monthSelectorType: "static",
                showMonths: 1,
                dateFormat: "Y-m-d",
                defaultDate: date,
                onChange: (_, dateStr) => {
                    close(dateStr)
                }
            })
        })

        return () => cancelAnimationFrame(id)
    }, [open, close, date])

    return { calendarRef }
}