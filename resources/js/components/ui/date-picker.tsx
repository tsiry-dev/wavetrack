
import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

type DatePickerProps = {
    id?: string;
    name: string;
    placeholder?: string;
    disabled?: boolean;
    value?: Date;
    onChange?: (date: Date | undefined) => void;
};

export default function DatePicker({
    id,
    name,
    placeholder = "Choisir une date",
    disabled,
    value,
    onChange,
}: DatePickerProps) {
    const [date, setDate] = useState<Date | undefined>(value);

    const handleSelect = (selectedDate: Date | undefined) => {
        setDate(selectedDate);
        onChange?.(selectedDate);
    };

    return (
        <>
            <input
                type="hidden"
                id={id}
                name={name}
                value={date ? format(date, "yyyy-MM-dd") : ""}
            />

            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        type="button"
                        variant="outline"
                        disabled={disabled}
                        className="w-full justify-start text-left font-normal"
                    >
                        <CalendarIcon className="mr-2 size-4" />

                        {date
                            ? format(date, "dd MMMM yyyy", { locale: fr })
                            : placeholder}
                    </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleSelect}
                        locale={fr}
                        // initialFocus
                    />
                </PopoverContent>
            </Popover>
        </>
    );
}
