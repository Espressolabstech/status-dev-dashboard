import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { notify } from '../../../utils/helpers/toaster.helpers';
import { Input } from '../../../components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import {
    Building2,
    ChevronRight,
    FileText,
    Plus,
    Users,
    Upload,
} from 'lucide-react';
import { Label } from '../../../components/ui/label';
import { Card, CardContent } from '../../../components/ui/card';
import { Switch } from '../../../components/ui/switch';
import {
    useInfiniteQuery,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query';
import {
    listAllOrganizations,
    registerOrganization,
} from '../../../api/adapters/organization';
import { path } from '../../../navigation/commanPaths';

const Organization = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [csvFile, setCsvFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    const observerTarget = useRef<HTMLDivElement>(null);
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState<OrganizationFormData>({
        sEmail: '',
        sPhoneNumber: '',
        sFirstName: '',
        sLastName: '',
        sOrgName: '',
        sAddressLineOne: '',
        sAddressLineTwo: '',
        sCity: '',
        sState: '',
        sCountry: '',
        sPinCode: '',
        sGstNumber: '',
        bIsAllUpdated: false,
    });

    const LIMIT = 10;

    const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
        useInfiniteQuery({
            queryKey: ['listAllOrganizations', searchQuery],
            queryFn: ({ pageParam = 0 }) =>
                listAllOrganizations({
                    sStart: pageParam,
                    sLimit: LIMIT,
                    sSearch: searchQuery || undefined,
                }),
            getNextPageParam: (lastPage, allPages) => {
                const loadedCount = allPages.reduce(
                    (acc, page) => acc + page.data.aOrganizations.length,
                    0
                );
                const totalCount = lastPage.data.nRecordsTotal;

                if (loadedCount >= totalCount) {
                    return undefined;
                }

                return loadedCount;
            },
            initialPageParam: 0,
        });

    const { mutate: registerMutation, isPending } = useMutation({
        mutationFn: (data: FormData) => registerOrganization(data),
        onSuccess: (data) => {
            notify('success', data.message);

            resetForm();
            setOpen(false);

            queryClient.invalidateQueries({
                queryKey: ['listAllOrganizations'],
            });
        },
        onError: (error) => {
            notify('error', error?.message);
        },
    });

    const handleObserver = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            const [target] = entries;
            if (target.isIntersecting && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        },
        [fetchNextPage, hasNextPage, isFetchingNextPage]
    );

    useState(() => {
        const observer = new IntersectionObserver(handleObserver, {
            threshold: 0.5,
        });

        const currentTarget = observerTarget.current;
        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    });

    const handleInputChange = (
        field: keyof OrganizationFormData,
        value: string | boolean
    ) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
                notify('error', 'Please upload a CSV file');
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                notify('error', 'File size must be less than 5MB');
                return;
            }
            setCsvFile(file);
            notify('success', `CSV file "${file.name}" selected`);
        }
    };

    const removeFile = () => {
        setCsvFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const resetForm = () => {
        setFormData({
            sEmail: '',
            sPhoneNumber: '',
            sFirstName: '',
            sLastName: '',
            sOrgName: '',
            sAddressLineOne: '',
            sAddressLineTwo: '',
            sCity: '',
            sState: '',
            sCountry: '',
            sPinCode: '',
            sGstNumber: '',
            bIsAllUpdated: false,
        });
        setCsvFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleAddOrganization = () => {
        const requiredFields: (keyof OrganizationFormData)[] = [
            'sEmail',
            'sPhoneNumber',
            'sFirstName',
            'sLastName',
            'sOrgName',
            'sAddressLineOne',
            'sCity',
            'sState',
            'sCountry',
            'sPinCode',
        ];

        for (const field of requiredFields) {
            if (!formData[field]) {
                notify(
                    'error',
                    `Please fill in ${field
                        .replace('s', '')
                        .replace(/([A-Z])/g, ' $1')
                        .trim()}`
                );
                return;
            }
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.sEmail)) {
            notify('error', 'Please enter a valid email address');
            return;
        }

        const submitData = new FormData();
        console.log(submitData);

        for (const key in formData) {
            const value = formData[key as keyof OrganizationFormData];

            if (key === 'sGstNumber' && !value) {
                continue;
            }

            submitData.append(
                key,
                typeof value === 'boolean' ? String(value) : value
            );
        }

        if (csvFile) {
            submitData.append('csvFile', csvFile);
        }
        registerMutation(submitData);
    };

    const allOrganizations =
        data?.pages.flatMap((page) => page.data.aOrganizations) || [];

    const totalRecords = data?.pages[0]?.data.nRecordsTotal || 0;

    const handleViewClick = (sId: string) => {
        navigate(`${path.viewOrganization}?${sId}`);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    Organizations
                </h1>
                <p className="text-muted-foreground">
                    Manage all organizations on the platform ({totalRecords}{' '}
                    total)
                </p>
            </div>

            <div className="flex items-center justify-between gap-4">
                <Input
                    placeholder="Search organizations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="max-w-sm"
                />
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" />
                            Add Organization
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Register New Organization</DialogTitle>
                            <DialogDescription>
                                Create a new organization with a manager
                                account. Optionally upload a CSV file to add
                                employees.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-6 py-4">
                            <div className="space-y-4">
                                <h3 className="font-semibold text-sm">
                                    Manager Information
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="firstName">
                                            First Name *
                                        </Label>
                                        <Input
                                            id="firstName"
                                            placeholder="John"
                                            value={formData.sFirstName}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sFirstName',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="lastName">
                                            Last Name *
                                        </Label>
                                        <Input
                                            id="lastName"
                                            placeholder="Doe"
                                            value={formData.sLastName}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sLastName',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email *</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="manager@company.com"
                                            value={formData.sEmail}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sEmail',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="phone">
                                            Phone Number *
                                        </Label>
                                        <Input
                                            id="phone"
                                            placeholder="234567890"
                                            value={formData.sPhoneNumber}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sPhoneNumber',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h3 className="font-semibold text-sm">
                                    Organization Information
                                </h3>
                                <div className="grid gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="orgName">
                                            Organization Name *
                                        </Label>
                                        <Input
                                            id="orgName"
                                            placeholder="Tech Corp"
                                            value={formData.sOrgName}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sOrgName',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="address1">
                                            Address Line 1 *
                                        </Label>
                                        <Input
                                            id="address1"
                                            placeholder="123 Main Street"
                                            value={formData.sAddressLineOne}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sAddressLineOne',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="address2">
                                            Address Line 2
                                        </Label>
                                        <Input
                                            id="address2"
                                            placeholder="Suite 100"
                                            value={formData.sAddressLineTwo}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sAddressLineTwo',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="city">City *</Label>
                                            <Input
                                                id="city"
                                                placeholder="New York"
                                                value={formData.sCity}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        'sCity',
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="state">
                                                State *
                                            </Label>
                                            <Input
                                                id="state"
                                                placeholder="NY"
                                                value={formData.sState}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        'sState',
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="country">
                                                Country *
                                            </Label>
                                            <Input
                                                id="country"
                                                placeholder="USA"
                                                value={formData.sCountry}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        'sCountry',
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="pinCode">
                                                Pin Code *
                                            </Label>
                                            <Input
                                                id="pinCode"
                                                placeholder="10001"
                                                value={formData.sPinCode}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        'sPinCode',
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                    {/* <div className="grid gap-2">
                                        <Label htmlFor="gst">GST Number</Label>
                                        <Input
                                            id="gst"
                                            placeholder="22AAAAA0000A1Z5"
                                            value={formData.sGstNumber}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'sGstNumber',
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div> */}

                                    {/* Toggle for bIsAllUpdated */}
                                    <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                                        <div className="space-y-0.5">
                                            <Label
                                                htmlFor="isAllUpdated"
                                                className="text-base font-medium"
                                            >
                                                Mark as Fully Updated
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Enable this if all organization
                                                information is complete and
                                                verified
                                            </p>
                                        </div>
                                        <Switch
                                            id="isAllUpdated"
                                            checked={formData.bIsAllUpdated}
                                            onCheckedChange={(checked) =>
                                                handleInputChange(
                                                    'bIsAllUpdated',
                                                    checked
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* CSV Upload (Optional) */}
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-sm">
                                        Bulk Employee Import (Optional)
                                    </h3>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Upload a CSV file to add multiple
                                        employees at once. You can also add them
                                        later.
                                    </p>
                                </div>

                                {!csvFile ? (
                                    <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                                        <p className="text-sm text-muted-foreground mb-2">
                                            Click to upload CSV or drag and drop
                                        </p>
                                        <p className="text-xs text-muted-foreground mb-4">
                                            CSV format: FirstName, LastName,
                                            Email, PhoneNumber, DepartmentName
                                        </p>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept=".csv"
                                            onChange={handleFileChange}
                                            className="hidden"
                                            id="csv-upload"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                        >
                                            Choose File
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <FileText className="h-5 w-5 text-primary" />
                                            <div>
                                                <p className="text-sm font-medium">
                                                    {csvFile.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {(
                                                        csvFile.size / 1024
                                                    ).toFixed(2)}{' '}
                                                    KB
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={removeFile}
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    resetForm();
                                    setOpen(false);
                                }}
                                disabled={isPending}
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={() => handleAddOrganization()}
                                disabled={isPending}
                            >
                                {isPending
                                    ? 'Registering...'
                                    : 'Register Organization'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {isLoading ? (
                <div className="text-center py-8 text-muted-foreground">
                    Loading organizations...
                </div>
            ) : allOrganizations.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                    No organizations found
                </div>
            ) : (
                <>
                    <div className="grid gap-4">
                        {allOrganizations.map((org) => (
                            <Card
                                key={org.sId}
                                className="hover:shadow-md transition-shadow"
                            >
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                                <Building2 className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg">
                                                    {org.sName}
                                                </h3>
                                                <p className="text-sm text-muted-foreground">
                                                    {org.sCity}, {org.sState}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-8">
                                            <div className="text-center">
                                                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                                                    <Users className="h-4 w-4" />
                                                    <span className="text-xs">
                                                        Users
                                                    </span>
                                                </div>
                                                <p className="text-2xl font-bold">
                                                    {org._count.User}
                                                </p>
                                            </div>
                                            <div className="text-center">
                                                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                                                    <FileText className="h-4 w-4" />
                                                    <span className="text-xs">
                                                        Updates
                                                    </span>
                                                </div>
                                                <p className="text-2xl font-bold">
                                                    {org._count.Updates}
                                                </p>
                                            </div>
                                            <Button
                                                onClick={() =>
                                                    handleViewClick(org.sId)
                                                }
                                                variant="outline"
                                                className="gap-2"
                                            >
                                                View Details
                                                <ChevronRight className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div ref={observerTarget} className="py-4">
                        {isFetchingNextPage && (
                            <div className="text-center text-muted-foreground">
                                Loading more organizations...
                            </div>
                        )}
                        {!hasNextPage && allOrganizations.length > 0 && (
                            <div className="text-center text-muted-foreground">
                                No more organizations to load
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default Organization;
