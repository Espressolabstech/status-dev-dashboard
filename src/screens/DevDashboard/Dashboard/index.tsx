import { useState, useMemo } from 'react';
import type { DateRange } from 'react-day-picker';
import { DateRangeFilter, StatCard } from '../../../components';
import {
    Building2,
    Clock,
    FileText,
    MessageSquare,
    TrendingUp,
    Users,
} from 'lucide-react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '../../../components/ui/card';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { useQuery } from '@tanstack/react-query';
import {
    dashboardCounter,
    dashboardUpdatesPerDay,
} from '../../../api/adapters/dashboard';
import { format, subDays } from 'date-fns';

const dailyActiveUsers = [
    { date: 'Mon', users: 42 },
    { date: 'Tue', users: 56 },
    { date: 'Wed', users: 48 },
    { date: 'Thu', users: 67 },
    { date: 'Fri', users: 73 },
    { date: 'Sat', users: 38 },
    { date: 'Sun', users: 29 },
];

const Dashboard = () => {
    const [dateRange, setDateRange] = useState<DateRange | undefined>({
        from: subDays(new Date(), 6),
        to: new Date(),
    });

    const { data: counterData, isLoading: isCounterLoading } = useQuery({
        queryKey: ['dashboardCounter'],
        queryFn: dashboardCounter,
    });

    const formattedDateRange = useMemo(() => {
        if (!dateRange?.from || !dateRange?.to) {
            return {
                startDate: format(subDays(new Date(), 6), 'yyyy-MM-dd'),
                endDate: format(new Date(), 'yyyy-MM-dd'),
            };
        }
        return {
            startDate: format(dateRange.from, 'yyyy-MM-dd'),
            endDate: format(dateRange.to, 'yyyy-MM-dd'),
        };
    }, [dateRange]);

    const { data: updatesPerDayData, isLoading: isUpdatesLoading } = useQuery({
        queryKey: ['dashboardUpdatesPerDay', formattedDateRange],
        queryFn: () => dashboardUpdatesPerDay(formattedDateRange),
        enabled: !!formattedDateRange.startDate && !!formattedDateRange.endDate,
    });

    const chartData = useMemo(() => {
        if (!updatesPerDayData?.data?.aUpdatesPerDay) return [];

        return updatesPerDayData.data.aUpdatesPerDay.map((item) => ({
            date: format(new Date(item.date), 'MMM dd'),
            updates: item.count,
        }));
    }, [updatesPerDayData]);

    const stats = useMemo(() => {
        if (!counterData?.data?.oCounts) {
            return {
                totalOrganizations: 0,
                totalUsers: 0,
                updatesToday: 0,
                avgUpdateLength: 0,
                orgTrend: { value: '0% from last month', positive: true },
                userTrend: { value: '0% from last month', positive: true },
                updatesTrend: { value: '0% from yesterday', positive: true },
            };
        }

        const data = counterData.data.oCounts;
        return {
            totalOrganizations: data.nTotalOrganizations.count,
            totalUsers: data.totalUsers.count,
            updatesToday: data.updatesToday.count,
            avgUpdateLength: data.averageUpdateLength.words,
            orgTrend: {
                value: `${data.nTotalOrganizations.percentage}% from last month`,
                positive: data.nTotalOrganizations.isIncrease,
            },
            userTrend: {
                value: `${data.totalUsers.percentage}% from last month`,
                positive: data.totalUsers.isIncrease,
            },
            updatesTrend: {
                value: `${data.updatesToday.percentage}% from yesterday`,
                positive: data.updatesToday.isIncrease,
            },
        };
    }, [counterData]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                        Overview of your daily updates platform
                    </p>
                </div>
                <DateRangeFilter
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Organizations"
                    value={isCounterLoading ? '-' : stats.totalOrganizations}
                    icon={Building2}
                    trend={stats.orgTrend}
                />
                <StatCard
                    title="Total Users"
                    value={
                        isCounterLoading
                            ? '-'
                            : stats.totalUsers.toLocaleString()
                    }
                    icon={Users}
                    trend={stats.userTrend}
                />
                <StatCard
                    title="Updates Today"
                    value={isCounterLoading ? '-' : stats.updatesToday}
                    icon={FileText}
                    trend={stats.updatesTrend}
                />
                <StatCard
                    title="Avg Update Length"
                    value={
                        isCounterLoading
                            ? '-'
                            : `${stats.avgUpdateLength} words`
                    }
                    icon={MessageSquare}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Daily Active Users
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={dailyActiveUsers}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    className="stroke-muted"
                                />
                                <XAxis dataKey="date" className="text-xs" />
                                <YAxis className="text-xs" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        border: '1px solid hsl(var(--border))',
                                        borderRadius: 'var(--radius)',
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="users"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth={2}
                                    dot={{ fill: 'hsl(var(--primary))' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Updates Per Day
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isUpdatesLoading ? (
                            <div className="flex items-center justify-center h-[300px]">
                                <p className="text-muted-foreground">
                                    Loading...
                                </p>
                            </div>
                        ) : chartData.length === 0 ? (
                            <div className="flex items-center justify-center h-[300px]">
                                <p className="text-muted-foreground">
                                    No data available
                                </p>
                            </div>
                        ) : (
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={chartData}>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        className="stroke-muted"
                                    />
                                    <XAxis dataKey="date" className="text-xs" />
                                    <YAxis className="text-xs" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'hsl(var(--card))',
                                            border: '1px solid hsl(var(--border))',
                                            borderRadius: 'var(--radius)',
                                        }}
                                    />
                                    <Bar
                                        dataKey="updates"
                                        fill="hsl(var(--primary))"
                                        radius={[4, 4, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        Update Type Distribution
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">
                                    Text Updates
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    68%
                                </span>
                            </div>
                            <div className="h-2 rounded-full bg-muted overflow-hidden">
                                <div
                                    className="h-full bg-primary"
                                    style={{ width: '68%' }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">
                                    Voice Updates
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    32%
                                </span>
                            </div>
                            <div className="h-2 rounded-full bg-muted overflow-hidden">
                                <div
                                    className="h-full bg-chart-2"
                                    style={{ width: '32%' }}
                                />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Dashboard;
