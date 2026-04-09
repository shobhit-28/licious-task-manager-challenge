import { Dialog, DialogPanel } from "@headlessui/react"
import { UseCalendarHook } from "./CalendarHook"
import type { JSX } from "react"

type Props = {
    open: boolean
    close: (date: string) => void
    date?: string
}

export const Calendar = ({
    open,
    close,
    date
}: Props): JSX.Element => {
    const { calendarRef } = UseCalendarHook(open, close, date)

    return (
        <Dialog
            open={open}
            as="div"
            className="w-full max-w-md sm:max-w-[95%] rounded-xl bg-white/10 p-6 sm:p-3 relative z-10 focus:outline-none"
            onClose={() => close("")}
        >
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <DialogPanel className="max-w-md rounded-xl bg-white/10 p-6 backdrop-blur-2xl">
                        <div ref={calendarRef}></div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    )
}