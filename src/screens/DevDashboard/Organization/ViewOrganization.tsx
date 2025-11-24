import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import {
    AlertTriangle,
    ArrowLeft,
    Building2,
    CheckCircle2,
    FileText,
    Mic,
    Users,
} from 'lucide-react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Avatar, AvatarFallback } from '../../../components/ui/avtar';
import { DateRangeFilter } from '../../../components/DateRangeFilter';
import { Badge } from '../../../components/ui/badge';
import type { DateRange } from 'react-day-picker';
import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import {
    getOrganizationDepartments,
    getOrganizationUpdates,
    getOrganizationUsers,
    viewOrganization,
} from '../../../api/adapters/organization';
import { useEffect, useRef } from 'react';

const ViewOrganization = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [dateRange, setDateRange] = useState<DateRange | undefined>();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const updatesScrollContainerRef = useRef<HTMLDivElement>(null);

    const userId = location.search.substring(1);

    const { data: organizationViewData, isLoading: isLoadingOrg } = useQuery({
        queryKey: ['organizationView', userId],
        queryFn: () => viewOrganization(userId || ''),
    });

    const { data: organizationDepartmentsData, isLoading: isLoadingDepts } =
        useQuery({
            queryKey: ['organizationDepartments', userId],
            queryFn: () => getOrganizationDepartments(userId || ''),
        });

    const {
        data: usersData,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading: isLoadingUsers,
    } = useInfiniteQuery({
        queryKey: ['organizationUsers', userId],
        queryFn: ({ pageParam = 0 }) =>
            getOrganizationUsers(
                { sStart: pageParam, sLimit: 10 },
                userId || ''
            ),
        getNextPageParam: (lastPage, allPages) => {
            const loadedUsers = allPages.reduce(
                (acc, page) => acc + (page?.data?.aUsers?.length || 0),
                0
            );
            if (lastPage?.data?.aUsers?.length === 10) {
                return loadedUsers;
            }
            return undefined;
        },
        initialPageParam: 0,
    });

    const {
        data: updatesData,
        fetchNextPage: fetchNextUpdates,
        hasNextPage: hasNextUpdates,
        isFetchingNextPage: isFetchingNextUpdates,
        isLoading: isLoadingUpdates,
    } = useInfiniteQuery({
        queryKey: ['organizationUpdates', userId, dateRange],
        queryFn: ({ pageParam = 0 }) =>
            getOrganizationUpdates(userId || '', {
                sStart: pageParam,
                sLimit: 10,
                startDate: dateRange?.from?.toISOString(),
                endDate: dateRange?.to?.toISOString(),
            }),
        getNextPageParam: (lastPage, allPages) => {
            const loadedUpdates = allPages.reduce(
                (acc, page) => acc + (page?.data?.aUpdates?.length || 0),
                0
            );
            if (lastPage?.data?.aUpdates?.length === 10) {
                return loadedUpdates;
            }
            return undefined;
        },
        initialPageParam: 0,
    });

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const handleScroll = () => {
            const { scrollTop, scrollHeight, clientHeight } = container;
            if (
                scrollTop + clientHeight >= scrollHeight * 0.8 &&
                hasNextPage &&
                !isFetchingNextPage
            ) {
                fetchNextPage();
            }
        };

        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
    }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

    useEffect(() => {
        const container = updatesScrollContainerRef.current;
        if (!container) return;

        const handleScroll = () => {
            const { scrollTop, scrollHeight, clientHeight } = container;
            if (
                scrollTop + clientHeight >= scrollHeight * 0.8 &&
                hasNextUpdates &&
                !isFetchingNextUpdates
            ) {
                fetchNextUpdates();
            }
        };

        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
    }, [fetchNextUpdates, hasNextUpdates, isFetchingNextUpdates]);

    if (isLoadingOrg || isLoadingDepts || isLoadingUsers) {
        return <div>Loading...</div>;
    }

    if (!organizationViewData?.data?.oOrganization) {
        return <div>Organization not found</div>;
    }

    const organization = organizationViewData.data.oOrganization;
    const { _count } = organization;

    const departments =
        organizationDepartmentsData?.data?.aDepartments?.filter(
            (dept) => dept.bIsActive && !dept.bIsDeleted
        ) || [];

    const allUsers =
        usersData?.pages.flatMap((page) => page?.data?.aUsers || []) || [];

    const filteredUsers = allUsers.filter(
        (user) =>
            user.sFirstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.sLastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.sEmail.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const allUpdates =
        updatesData?.pages.flatMap((page) => page?.data?.aUpdates || []) || [];

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => navigate('/organization')}
                >
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            {organization.sName}
                        </h1>
                        <p className="text-muted-foreground">
                            {_count.User} users · {_count.Updates} updates
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Users
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{_count.User}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Updates
                        </CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {_count.Updates}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Departments
                        </CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {_count.Department}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Departments</CardTitle>
                </CardHeader>
                <CardContent>
                    {departments.length === 0 ? (
                        <p className="text-muted-foreground text-center py-4">
                            No departments found
                        </p>
                    ) : (
                        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                            {departments.map((dept) => (
                                <div
                                    key={dept.sId}
                                    className="rounded-lg border bg-card p-4"
                                >
                                    <h4 className="font-semibold mb-2">
                                        {dept.sName}
                                    </h4>
                                    <div className="space-y-1 text-sm text-muted-foreground">
                                        <p>{dept._count.User} users</p>
                                        <p>{dept.nTotalUpdates} updates</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Users</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <Input
                            placeholder="Search users..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="max-w-sm"
                        />
                    </div>
                    <div className="border rounded-md">
                        <div
                            ref={scrollContainerRef}
                            className="max-h-[500px] overflow-y-auto"
                        >
                            <table className="w-full">
                                <thead className="sticky top-0 bg-background border-b">
                                    <tr>
                                        <th className="text-left p-4 font-medium">
                                            User
                                        </th>
                                        <th className="text-left p-4 font-medium">
                                            Department
                                        </th>
                                        <th className="text-left p-4 font-medium">
                                            Updates
                                        </th>
                                        <th className="text-left p-4 font-medium">
                                            Last Login
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="text-center text-muted-foreground py-8"
                                            >
                                                No users found
                                            </td>
                                        </tr>
                                    ) : (
                                        <>
                                            {filteredUsers.map((user) => (
                                                <tr
                                                    key={user.sId}
                                                    className="border-b hover:bg-muted/50"
                                                >
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-3">
                                                            <Avatar className="h-8 w-8">
                                                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                                                    {
                                                                        user
                                                                            .sFirstName[0]
                                                                    }
                                                                    {
                                                                        user
                                                                            .sLastName[0]
                                                                    }
                                                                </AvatarFallback>
                                                            </Avatar>
                                                            <div>
                                                                <p className="font-medium">
                                                                    {
                                                                        user.sFirstName
                                                                    }{' '}
                                                                    {
                                                                        user.sLastName
                                                                    }
                                                                </p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {
                                                                        user.sEmail
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <Badge variant="secondary">
                                                            {user.department
                                                                ?.sName ||
                                                                'N/A'}
                                                        </Badge>
                                                    </td>
                                                    <td className="p-4">
                                                        {user._count.Updates}
                                                    </td>
                                                    <td className="p-4 text-muted-foreground">
                                                        {user.dLastLogin
                                                            ? new Date(
                                                                  user.dLastLogin
                                                              ).toLocaleString()
                                                            : 'Never'}
                                                    </td>
                                                </tr>
                                            ))}
                                            {isFetchingNextPage && (
                                                <tr>
                                                    <td
                                                        colSpan={4}
                                                        className="text-center py-4 text-muted-foreground"
                                                    >
                                                        Loading more users...
                                                    </td>
                                                </tr>
                                            )}
                                        </>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Updates Feed</CardTitle>
                        <DateRangeFilter
                            dateRange={dateRange}
                            onDateRangeChange={setDateRange}
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoadingUpdates ? (
                        <div className="text-center py-8 text-muted-foreground">
                            Loading updates...
                        </div>
                    ) : (
                        <div
                            ref={updatesScrollContainerRef}
                            className="space-y-4 max-h-[600px] overflow-y-auto"
                        >
                            {allUpdates.length === 0 ? (
                                <p className="text-center text-muted-foreground py-8">
                                    No updates found
                                </p>
                            ) : (
                                <>
                                    {allUpdates.map((update: any) => (
                                        <Card
                                            key={update.sId}
                                            className="border-l-4 border-l-primary/50"
                                        >
                                            <CardContent className="pt-6">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarFallback className="bg-primary/10 text-primary">
                                                                {update.user
                                                                    ?.sFirstName?.[0] ||
                                                                    'U'}
                                                                {update.user
                                                                    ?.sLastName?.[0] ||
                                                                    'N'}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <p className="font-semibold">
                                                                {
                                                                    update.user
                                                                        ?.sFirstName
                                                                }{' '}
                                                                {
                                                                    update.user
                                                                        ?.sLastName
                                                                }
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                {new Date(
                                                                    update.dCreatedAt
                                                                ).toLocaleString()}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <Badge
                                                        variant="outline"
                                                        className="gap-1"
                                                    >
                                                        {update.eUpdateType ===
                                                        'voice' ? (
                                                            <Mic className="h-3 w-3" />
                                                        ) : (
                                                            <FileText className="h-3 w-3" />
                                                        )}
                                                        {update.eUpdateType}
                                                    </Badge>
                                                </div>

                                                <div className="space-y-3">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <h4 className="text-sm font-medium">
                                                                Raw Content
                                                            </h4>
                                                            {update.sTranscription ===
                                                                null &&
                                                                update.eUpdateType ===
                                                                    'voice' && (
                                                                    <Badge
                                                                        variant="destructive"
                                                                        className="gap-1"
                                                                    >
                                                                        <AlertTriangle className="h-3 w-3" />
                                                                        Transcription
                                                                        Failed
                                                                    </Badge>
                                                                )}
                                                        </div>
                                                        <p className="text-sm text-muted-foreground">
                                                            {update.eUpdateType ===
                                                            'voice'
                                                                ? update.sTranscription ||
                                                                  '[Transcription not available]'
                                                                : update.sUpdateText}
                                                        </p>
                                                    </div>

                                                    {update.sSummary && (
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <h4 className="text-sm font-medium">
                                                                    AI Summary
                                                                </h4>
                                                                <Badge
                                                                    variant="outline"
                                                                    className="gap-1 bg-success/10 text-success border-success/20"
                                                                >
                                                                    <CheckCircle2 className="h-3 w-3" />
                                                                    Success
                                                                </Badge>
                                                            </div>
                                                            <p className="text-sm text-foreground">
                                                                {
                                                                    update.sSummary
                                                                }
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                    {isFetchingNextUpdates && (
                                        <div className="text-center py-4 text-muted-foreground">
                                            Loading more updates...
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default ViewOrganization;
