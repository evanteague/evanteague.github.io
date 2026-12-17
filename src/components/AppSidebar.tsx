import { useQuery } from '@tanstack/react-query';
import { Mail } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useServerFn } from '@tanstack/react-start';
import {
  getWorks as getServerWorks,
  getProjects as getServerProjects,
} from '@/data/requests';
import { WORKS, PROJECTS, CODE_SAMPLES } from '@/data/data';

function NavGroup({
  label,
  items,
}: {
  label: string;
  items: { title: string }[];
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <a href={`#${item.title}`}>
                  <span>{item.title}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function AppSidebar() {
  // Uncomment to use server functions
  // const getWorks = useServerFn(getServerWorks);
  // const getProjects = useServerFn(getServerProjects);

  // const { data: works } = useQuery({
  //   queryKey: ['works'],
  //   queryFn: () => getWorks(),
  // });
  // const { data: projects } = useQuery({
  //   queryKey: ['projects'],
  //   queryFn: () => getProjects(),
  // });

  const works = WORKS;
  const projects = PROJECTS;
  const codeSamples = CODE_SAMPLES;
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#top">
                <Avatar className="size-8 rounded-lg">
                  <AvatarImage src="/profile_pic.jpeg" alt="Evan Teague" />
                  <AvatarFallback className="rounded-lg">ET</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Evan Teague</span>
                  <span className="truncate text-xs text-muted-foreground">
                    Senior Software Engineer
                  </span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavGroup label="Work Experience" items={works} />
        <NavGroup label="Personal Projects" items={projects} />
        <NavGroup label="Code Samples" items={codeSamples} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#contact">
                <Mail />
                <span>Contact</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
