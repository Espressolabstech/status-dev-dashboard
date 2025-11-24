import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/helpers/utils';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
        value: string;
        positive: boolean;
    };
    className?: string;
}

const StatCard = ({
    title,
    value,
    icon: Icon,
    trend,
    className,
}: StatCardProps) => {
    return (
        <Card className={cn('transition-shadow hover:shadow-md', className)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                {trend && (
                    <p
                        className={cn(
                            'text-xs mt-1',
                            trend.positive ? 'text-success' : 'text-destructive'
                        )}
                    >
                        {trend.positive ? '↑' : '↓'} {trend.value}
                    </p>
                )}
            </CardContent>
        </Card>
    );
};

export { StatCard };
