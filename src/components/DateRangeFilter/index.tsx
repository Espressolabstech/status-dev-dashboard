import { Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar as CalendarComponent } from '../ui/calendar';
import { format } from 'date-fns';
import type { DateRange } from 'react-day-picker';

interface DateRangeFilterProps {
    dateRange: DateRange | undefined;
    onDateRangeChange: (range: DateRange | undefined) => void;
}

const DateRangeFilter = ({
    dateRange,
    onDateRangeChange,
}: DateRangeFilterProps) => {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" className="gap-2">
                    <Calendar className="h-4 w-4" />
                    {dateRange?.from ? (
                        dateRange.to ? (
                            <>
                                {format(dateRange.from, 'MMM dd, yyyy')} -{' '}
                                {format(dateRange.to, 'MMM dd, yyyy')}
                            </>
                        ) : (
                            format(dateRange.from, 'MMM dd, yyyy')
                        )
                    ) : (
                        'Select date range'
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
                <CalendarComponent
                    mode="range"
                    selected={dateRange}
                    onSelect={onDateRangeChange}
                    numberOfMonths={2}
                />
            </PopoverContent>
        </Popover>
    );
};

export { DateRangeFilter };
