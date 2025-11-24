import { NavLink } from '../../components';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from '../../components/ui/sidebar';
import {
    LayoutDashboard,
    Users,
    Building2,
    FileText,
    AlertCircle,
    UserCog,
    MessageSquare,
} from 'lucide-react';
import { path } from '../../navigation/commanPaths';

const menuItems = [
    { title: 'Dashboard', url: path.dashboard, icon: LayoutDashboard },
    { title: 'Organizations', url: path.organization, icon: Building2 },
    { title: 'Users', url: '/users', icon: Users },
    { title: 'Updates Feed', url: '/updates', icon: FileText },
    { title: 'Feedback', url: '/feedback', icon: MessageSquare },
    { title: 'Error Logs', url: '/errors', icon: AlertCircle },
    { title: 'Impersonate', url: '/impersonate', icon: UserCog },
];

const AdminLayout = ({ children }: AdminPortal) => {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full">
                <Sidebar className="border-r border-sidebar-border">
                    <SidebarHeader className="border-b border-sidebar-border p-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
                                <LayoutDashboard className="h-4 w-4 text-sidebar-primary-foreground" />
                            </div>
                            <div>
                                <h2 className="text-sm font-semibold text-sidebar-foreground">
                                    Dev Admin
                                </h2>
                                <p className="text-xs text-sidebar-foreground/60">
                                    Status Daily Portal
                                </p>
                            </div>
                        </div>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupLabel className="text-sidebar-foreground/60">
                                Navigation
                            </SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {menuItems.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton asChild>
                                                <NavLink
                                                    to={item.url}
                                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                                                    activeClassName="bg-sidebar-accent font-medium"
                                                >
                                                    <item.icon className="h-4 w-4" />
                                                    <span>{item.title}</span>
                                                </NavLink>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                </Sidebar>
                <div className="flex-1 flex flex-col">
                    <header className="sticky top-0 z-10 flex h-14 items-center border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                        <SidebarTrigger />
                        <div className="flex-1" />
                    </header>
                    <main className="flex-1 p-6 md:p-8 lg:p-10">
                        {children}
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
};

export default AdminLayout;
